<?php

use App\Http\Controllers\ContactController;
use App\Http\Controllers\FAQController;
use App\Http\Controllers\HotelController;
use App\Http\Controllers\RoomController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\RootController;

Route::get('/', [RootController::class, 'index']);
Route::get('/hotel', [HotelController::class, 'index']);
Route::get('/rooms', [RoomController::class, 'index']);
Route::get('/rooms/{slug}', [RoomController::class, 'show']);
Route::get('/rooms/{slug}/create', [RoomController::class, 'create']);
Route::get('/contact', [ContactController::class, 'index']);
Route::get('/faq', [FAQController::class, 'index']);
