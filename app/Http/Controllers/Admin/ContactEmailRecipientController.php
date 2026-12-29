<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactEmailRecipient;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class ContactEmailRecipientController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/EmailRecipients/Index', [
            'recipients' => ContactEmailRecipient::latest()->paginate(20),
            'stats' => [
                'total' => ContactEmailRecipient::count(),
                'active' => ContactEmailRecipient::where('is_active', true)->count(),
                'inactive' => ContactEmailRecipient::where('is_active', false)->count(),
            ],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        ContactEmailRecipient::create($this->validated($request));

        return back()->with('success', 'Email recipient added successfully.');
    }

    public function update(Request $request, ContactEmailRecipient $recipient): RedirectResponse
    {
        $recipient->update($this->validated($request, $recipient));

        return back()->with('success', 'Email recipient updated successfully.');
    }

    public function toggle(ContactEmailRecipient $recipient): RedirectResponse
    {
        $recipient->update(['is_active' => !$recipient->is_active]);

        return back()->with('success', 'Recipient status updated.');
    }

    public function destroy(ContactEmailRecipient $recipient): RedirectResponse
    {
        $recipient->delete();

        return back()->with('success', 'Email recipient deleted.');
    }

    private function validated(Request $request, ?ContactEmailRecipient $recipient = null): array
    {
        $email = $request->input('email');
        if (is_string($email)) {
            $request->merge(['email' => strtolower(trim($email))]);
        }

        $unique = Rule::unique('contact_email_recipients', 'email');
        if ($recipient) {
            $unique->ignore($recipient->id);
        }

        return $request->validate([
            'name' => ['required', 'string', 'max:150'],
            'email' => ['required', 'email', 'max:255', $unique],
            'is_active' => ['required', 'boolean'],
        ]);
    }
}
