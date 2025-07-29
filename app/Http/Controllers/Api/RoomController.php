<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Room;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Cache;
use Illuminate\Http\Request;

class RoomController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $page = $request->query('page');

        if ($page) {
            $perPage = 9;
            $rooms = Room::paginate($perPage, ['*'], 'page', $page);

            return response()->json([
                'data' => $rooms,
            ]);
        } else {
            $rooms = Room::all();

            return response()->json([
                'data' => $rooms,
            ]);
        }
    }


    public function show($slug): object
    {
        $room = Room::where('slug', $slug)->firstOrFail();

        return response()->json($room)->header('Cache-Control', 'public, max-age=600');;
    }
}
