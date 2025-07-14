<?php

namespace App\Http\Controllers;

use Inertia\Inertia;

class RootController extends Controller
{
    public function index()
    {
        return Inertia::render('Home/index', [
            'title' => 'Home'
        ]);
    }
}
