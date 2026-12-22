<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\StoreContactRequest;
use App\Models\Contact;
use Illuminate\Http\RedirectResponse;

class ContactController extends Controller
{
    public function store(StoreContactRequest $request): RedirectResponse
    {
        Contact::create($request->validated());

        return back()
            ->with('success', 'Grazie per il tuo messaggio! Il nostro laboratorio ti risponderà al più presto.');
    }
}
