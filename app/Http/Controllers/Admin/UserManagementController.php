<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class UserManagementController extends Controller
{
    /**
     * Roles managed from this screen.
     */
    private const ROLES = ['user', 'marketing', 'admin'];

    /**
     * Display normal users, marketing members and administrators.
     */
    public function index(Request $request): Response
    {
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'role' => ['nullable', Rule::in(['all', ...self::ROLES])],
        ]);

        $search = trim($filters['search'] ?? '');
        $role = $filters['role'] ?? 'all';

        $users = User::query()
            ->whereIn('role', self::ROLES)
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($subQuery) use ($search) {
                    $subQuery
                        ->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%");
                });
            })
            ->when($role !== 'all', function ($query) use ($role) {
                $query->where('role', $role);
            })
            ->orderByRaw("CASE role WHEN 'admin' THEN 0 WHEN 'marketing' THEN 1 ELSE 2 END")
            ->orderBy('name')
            ->paginate(10)
            ->withQueryString()
            ->through(fn(User $user) => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'created_at' => $user->created_at?->toISOString(),
                'updated_at' => $user->updated_at?->toISOString(),
            ]);

        return Inertia::render('Admin/Users/Index', [
            'users' => $users,
            'filters' => [
                'search' => $search,
                'role' => $role,
            ],
            'statistics' => [
                'total' => User::whereIn('role', ['user', 'marketing', 'admin'])->count(),
                'users' => User::where('role', 'user')->count(),
                'marketing' => User::where('role', 'marketing')->count(),
                'admins' => User::where('role', 'admin')->count(),
            ],
            'currentUserId' => $request->user()->id,
        ]);
    }

    /**
     * Create a normal user, marketing member or administrator.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => [
                'required',
                'string',
                'email',
                'max:255',
                'unique:users,email',
            ],
            'password' => ['required', 'string', 'min:8', 'max:255'],
            'role' => ['required', Rule::in(self::ROLES)],
        ]);

        User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => $validated['role'],
        ]);

        return back()->with('success', match ($validated['role']) {
            'admin' => 'Administrator created successfully.',
            'marketing' => 'Marketing member created successfully.',
            default => 'User created successfully.',
        });
    }

    /**
     * Update a user's details or role.
     */
    public function update(Request $request, User $user): RedirectResponse
    {
        abort_unless(in_array($user->role, self::ROLES, true), 404);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => [
                'required',
                'string',
                'email',
                'max:255',
                Rule::unique('users', 'email')->ignore($user->id),
            ],
            'role' => ['required', Rule::in(self::ROLES)],
            'password' => ['nullable', 'string', 'min:8', 'max:255'],
        ]);

        DB::transaction(function () use ($request, $user, $validated) {
            $lockedUser = User::query()
                ->whereKey($user->id)
                ->lockForUpdate()
                ->firstOrFail();

            $changingOwnRole = (int) $request->user()->id === (int) $lockedUser->id
                && $validated['role'] !== $lockedUser->role;

            if ($changingOwnRole) {
                abort(422, 'You cannot change your own administrator role.');
            }

            if (
                $lockedUser->role === 'admin'
                && $validated['role'] !== 'admin'
            ) {
                $adminCount = User::query()
                    ->where('role', 'admin')
                    ->lockForUpdate()
                    ->count();

                if ($adminCount <= 1) {
                    abort(422, 'You cannot remove the last administrator.');
                }
            }

            $lockedUser->name = $validated['name'];
            $lockedUser->email = $validated['email'];
            $lockedUser->role = $validated['role'];

            if (!empty($validated['password'])) {
                $lockedUser->password = Hash::make($validated['password']);
            }

            $lockedUser->save();
        });

        return back()->with('success', 'Account updated successfully.');
    }

    /**
     * Delete an account without allowing self-deletion
     * or removal of the last administrator.
     */
    public function destroy(Request $request, User $user): RedirectResponse
    {
        abort_unless(in_array($user->role, self::ROLES, true), 404);

        if ((int) $request->user()->id === (int) $user->id) {
            return back()->with('error', 'You cannot delete your own account.');
        }

        DB::transaction(function () use ($user) {
            $lockedUser = User::query()
                ->whereKey($user->id)
                ->lockForUpdate()
                ->firstOrFail();

            if ($lockedUser->role === 'admin') {
                $adminCount = User::query()
                    ->where('role', 'admin')
                    ->lockForUpdate()
                    ->count();

                if ($adminCount <= 1) {
                    abort(422, 'You cannot delete the last administrator.');
                }
            }

            $lockedUser->delete();
        });

        return back()->with('success', 'Account deleted successfully.');
    }
}
