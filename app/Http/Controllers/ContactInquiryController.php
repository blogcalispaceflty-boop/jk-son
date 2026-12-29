<?php

namespace App\Http\Controllers;

use App\Models\AnalyticsEvent;
use App\Models\AnalyticsSession;
use App\Models\ContactEmailRecipient;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Mail\Message;
use Illuminate\Validation\ValidationException;
use Throwable;

class ContactInquiryController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:150'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:30'],
            'subject' => ['nullable', 'string', 'max:150'],
            'message' => ['required', 'string', 'max:5000'],
        ]);

        $recipients = ContactEmailRecipient::where('is_active', true)
            ->orderBy('id')->pluck('email')->unique()->values()->all();

        if (!$recipients) {
            throw ValidationException::withMessages([
                'message' => 'The contact form is temporarily unavailable. Please try again later or use our direct email address.',
            ]);
        }

        $subject = preg_replace('/[\r\n]+/', ' ', $data['subject'] ?? 'Diamond inquiry');
        $body = "New JK SONS contact inquiry\n\n"
            . "Name: {$data['name']}\nEmail: {$data['email']}\n"
            . 'Phone: ' . ($data['phone'] ?? 'Not provided') . "\n"
            . "Subject: {$subject}\n\n{$data['message']}";

        try {
            Mail::raw($body, function (Message $mail) use ($recipients, $data, $subject) {
                $mail->to($recipients[0])
                    ->replyTo($data['email'])
                    ->subject('JK SONS Contact: ' . $subject);

                if (count($recipients) > 1) {
                    $mail->bcc(array_slice($recipients, 1));
                }
            });
        } catch (Throwable $exception) {
            report($exception);

            throw ValidationException::withMessages([
                'message' => 'We could not send your message. Please try again later.',
            ]);
        }

        try {
            $sessionId = $request->hasSession() ? $request->session()->getId() : 'server';
            $session = AnalyticsSession::query()->where('session_id', $sessionId)->first();

            AnalyticsEvent::query()->create([
                'analytics_session_id' => $session?->id,
                'session_id' => $sessionId,
                'event_type' => 'conversion',
                'path' => '/contact',
                'page_name' => 'Contact',
                'target_key' => 'contact_inquiry',
                'label' => 'Contact Inquiry Submitted',
                'country_code' => $session?->country_code ?? 'Unknown',
                'city' => $session?->city,
                'device_type' => $session?->device_type ?? 'Unknown',
                'browser' => $session?->browser ?? 'Unknown',
                'os' => $session?->os ?? 'Unknown',
                'created_at' => now(),
            ]);
        } catch (Throwable $exception) {
            report($exception);
        }

        return back()->with('success', 'Your message has been sent successfully.');
    }
}
