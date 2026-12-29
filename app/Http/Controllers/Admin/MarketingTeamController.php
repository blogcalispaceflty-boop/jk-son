<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class MarketingTeamController extends Controller
{
    public function index(): Response
    {
        $members = User::query()
            ->where('role', 'marketing')
            ->where('is_admin', false)
            ->latest()
            ->paginate(10)
            ->withQueryString()
            ->through(fn (User $user) => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'created_at' => $user->created_at?->format('d M Y'),
            ]);

        return Inertia::render('MarketingTeam/Index', [
            'members' => $members,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:6', 'confirmed'],
        ]);

        User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => $validated['password'],
            'role' => 'marketing',
            'is_admin' => false,
        ]);

        return redirect()
            ->route('admin.marketing-team.index')
            ->with('success', 'Marketing team member created successfully.');
    }

    public function destroy(User $user): RedirectResponse
    {
        abort_unless(
            $user->role === 'marketing' && ! $user->is_admin,
            404
        );

        $user->delete();

        return redirect()
            ->route('admin.marketing-team.index')
            ->with('success', 'Marketing team member deleted successfully.');
    }

    public function update(Request $request, User $member)
    {
        // Only allow editing marketing accounts.
        abort_unless($member->role === 'marketing', 404);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],

            'email' => [
                'required',
                'email',
                'max:255',
                Rule::unique('users', 'email')->ignore($member->id),
            ],

            'password' => [
                'nullable',
                'string',
                'min:6',
                'confirmed',
            ],
        ]);

        $member->name = $validated['name'];
        $member->email = $validated['email'];

        // Change the password only when a new one is provided.
        if (! empty($validated['password'])) {
            $member->password = Hash::make($validated['password']);
        }

        // Do not change the member's role.
        $member->save();

        return redirect()
            ->back()
            ->with('success', 'Marketing team member updated successfully.');
    }
}
