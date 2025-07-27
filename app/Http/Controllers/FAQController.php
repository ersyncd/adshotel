<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class FAQController extends Controller
{
    public function index()
    {
        return Inertia::render('FAQ/index', [
            'title' => 'Home',
            'showHeader' => false,
        ]);
    }
}
