<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Booking;
use Illuminate\Support\Facades\Mail;
use App\Mail\BookingMail;
use App\Models\Room;
use Carbon\Carbon;

class BookingController extends Controller
{
    public function index()
    {
        return response()->json(Booking::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'room_id' => 'required|integer|exists:rooms,id',
            'guest_name' => 'required|string|max:255',
            'guest_email' => 'required|email|max:255',
            'check_in' => 'required|date',
            'check_out' => 'required|date|after:check_in',
        ]);

        $overlap = Booking::where('room_id', $validated['room_id'])
            ->where(function ($query) use ($validated) {
                $query->whereBetween('check_in', [$validated['check_in'], $validated['check_out']])
                    ->orWhereBetween('check_out', [$validated['check_in'], $validated['check_out']])
                    ->orWhere(function ($query) use ($validated) {
                        $query->where('check_in', '<=', $validated['check_in'])
                            ->where('check_out', '>=', $validated['check_out']);
                    });
            })
            ->exists();

        if ($overlap) {
            return response()->json(['error' => 'The selected dates are already booked for this room.'], 422);
        }

        $booking = Booking::create($validated);

        if ($booking) {
            $room = Room::where('id', $request->room_id)->firstOrFail();

            $checkIn = Carbon::parse($booking->check_in);
            $checkOut = Carbon::parse($booking->check_out);
            $nights = $checkIn->diffInDays($checkOut);
            $pricePerNight = $room->price;
            $totalPrice = $nights * $pricePerNight;

            $bookingDto = [
                'room_id' => $booking->room_id,
                'booking_id' => $booking->id,
                'guest_name' => $booking->guest_name,
                'guest_email' => $booking->guest_email,
                'check_in' => $booking->check_in,
                'check_out' => $booking->check_out,
                'status' => $booking->status,
                'nights' => $nights,
                'total_price' => $totalPrice,
                'room' => [
                    'name' => $room->name,
                    'price' => $room->price,
                    'size' => $room->size,
                    'capacity' => $room->capacity,
                    'services' => $room->services,
                    'bedType' => $room->bedType,
                    'type' => $room->type,
                ]
            ];

            Mail::to($request->guest_email)->send(new BookingMail($bookingDto));
        }

        return response()->json($booking, 201);
    }

    public function show($id)
    {
        $booking = Booking::findOrFail($id);
        return response()->json($booking);
    }

    public function update(Request $request, $id)
    {
        $booking = Booking::findOrFail($id);

        $validated = $request->validate([
            'room_id' => 'sometimes|integer|exists:rooms,id',
            'guest_name' => 'sometimes|string|max:255',
            'guest_email' => 'sometimes|email|max:255',
            'check_in' => 'sometimes|date',
            'check_out' => 'sometimes|date|after:check_in',
            'status' => 'sometimes|string|max:50',
            'notes' => 'nullable|string',
        ]);

        $booking->update($validated);

        return response()->json($booking);
    }

    public function destroy($id)
    {
        $booking = Booking::findOrFail($id);
        $booking->delete();

        return response()->json(['message' => 'Booking deleted successfully']);
    }
}
