<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Room;
use Illuminate\Support\Facades\Cache;
use Illuminate\Http\Request;

class RoomController extends Controller
{
    public function index(): object
    {
        $rooms = Cache::remember('rooms.all', 60 * 60, function () {
            return Room::all();
        });

        return response()->json($rooms)->header('Cache-Control', 'public, max-age=600');
    }

    public function show($slug): object
    {
        $room = Room::where('slug', $slug)->firstOrFail();

        return response()->json($room)->header('Cache-Control', 'public, max-age=600');;
    }
}
