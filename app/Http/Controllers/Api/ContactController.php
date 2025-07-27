<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\ContactMail;
use App\Models\ContactMessage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'subject' => 'required|string|max:255',
            'message' => 'required|string',
        ]);

        $contact = ContactMessage::create($validated);
        $adminMail = 'akunpo5521@gmail.com';
        $generateKey = base64_encode($contact);

        if ($contact) {
            Mail::to($adminMail)->send(new ContactMail($adminMail, $contact, $generateKey));
        }

        return response()->json($contact, 201);
    }

    public function read(Request $request)
    {
        $key = $request->query('key');
        $decodeKey = json_decode(base64_decode($key));

        $contact = ContactMessage::find($decodeKey->id);

        if (!$contact || $contact->is_read) {
            return response()->json([
                'error' => 'Not Found'
            ], 404);
        }

        $contact->update([
            'is_read' => true,
        ]);

        return redirect('http://localhost:8000');
    }
}
