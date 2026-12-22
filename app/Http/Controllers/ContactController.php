<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|min:3|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'required|regex:/^([0-9\s\-\+\(\)]*)$/|min:10',
            'subject' => 'required|min:3|max:255',
            'message' => 'required|min:10',
        ]);

        Contact::create($validated);

        return redirect()->back()->with('success', 'Thank you for your message. We will contact you soon!');
    }
}
