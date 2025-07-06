<?php

use App\Http\Controllers\HotelController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\RootController;

Route::get('/', [RootController::class, 'index']);
Route::get('/hotel', [HotelController::class, 'index']);
