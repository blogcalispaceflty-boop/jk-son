<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class LoginController extends Controller
{
    /**
     * Show the login page.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Login');
    }

    /**
     * Handle an incoming authentication request.
     */
    public function store(Request $request)
    {
        // 1. Validate the submitted fields.
        $validated = $request->validate([
            'email' => [
                'required',
                'string',
                'email',
                'max:255',
            ],
            'password' => [
                'required',
                'string',
            ],
            'remember' => [
                'nullable',
                'boolean',
            ],
        ], [
            'email.required' => 'Please enter your email address.',
            'email.email' => 'Please enter a valid email address.',
            'email.max' => 'Email cannot exceed 255 characters.',
            'password.required' => 'Please enter your password.',
        ]);

        // 2. Find the user by email.
        $user = User::where('email', $validated['email'])->first();

        // 3. Show an email-specific error if the email is not registered.
        if (! $user) {
            throw ValidationException::withMessages([
                'email' => 'Email is not correct.',
            ]);
        }

        // 4. Verify the password.
        if (! Hash::check($validated['password'], $user->password)) {
            throw ValidationException::withMessages([
                'password' => 'Password is not correct.',
            ]);
        }

        // 5. Log in the user and regenerate the session.
        Auth::login($user, $request->boolean('remember'));

        $request->session()->regenerate();

        // 6. Redirect according to the user's role.
        if ($user->isAdmin()) {
            return redirect()->route('admin.dashboard');
        }

        if ($user->isMarketing()) {
            return redirect()->route('marketing.dashboard');
        }

        if ($user->isNormalUser()) {
            return redirect()->route('blogs.index');
        }

        // 7. Log out accounts with an invalid role.
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        throw ValidationException::withMessages([
            'email' => 'This account does not have a valid role.',
        ]);
    }

    /**
     * Log the user out of the application.
     */
    public function destroy(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('home');
    }
}
