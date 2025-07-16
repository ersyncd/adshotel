<?php

namespace App\Http\Controllers;

use App\Models\Room;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RoomController extends Controller
{
    public function index()
    {
        return Inertia::render('Rooms/index', [
            'title' => 'Rooms'
        ]);
    }

    public function show($slug)
    {
        $room = Room::where('slug', $slug)->firstOrFail();

        return Inertia::render('Rooms/Detail/index', [
            'title' => $room->name,
            'room' => $room,
            'showHeader' => false,
            'showFooter' => false,
        ]);
    }

    public function create($slug)
    {
        $room = Room::where('slug', $slug)->firstOrFail();

        return Inertia::render('Rooms/Create/index', [
            'title' => $room->name,
            'room' => $room,
            'showHeader' => false,
            'showFooter' => false,
        ]);
    }
}
