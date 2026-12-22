<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Contact;
use Illuminate\Http\RedirectResponse;
use Illuminate\View\View;

class AdminMessageController extends Controller
{
    public function index(): View
    {
        return view('admin.messages.index', [
            'messages' => Contact::query()->latest()->paginate(15),
            'unreadCount' => Contact::where('is_read', false)->count(),
        ]);
    }

    public function toggleRead(Contact $contact): RedirectResponse
    {
        $contact->update(['is_read' => ! $contact->is_read]);

        return back()->with('success', 'Stato del messaggio aggiornato.');
    }

    public function destroy(Contact $contact): RedirectResponse
    {
        $contact->delete();

        return back()->with('success', 'Messaggio eliminato.');
    }
}
