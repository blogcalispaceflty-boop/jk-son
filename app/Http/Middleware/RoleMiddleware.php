<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RoleMiddleware
{
    public function handle(
        Request $request,
        Closure $next,
        string ...$roles
    ): Response {
        $user = $request->user();

        if (! $user) {
            abort(401, 'Please log in to continue.');
        }

        // Check the user's actual database role.
        $userRole = strtolower(trim((string) $user->role));

        foreach ($roles as $role) {
            $role = strtolower(trim($role));

            $allowed = match ($role) {
                'admin' => $userRole === 'admin'
                    || (method_exists($user, 'isAdmin') && $user->isAdmin()),

                'marketing' => $userRole === 'marketing'
                    || (method_exists($user, 'isMarketing') && $user->isMarketing()),

                'user' => $userRole === 'user'
                    || (method_exists($user, 'isNormalUser') && $user->isNormalUser()),

                default => false,
            };

            if ($allowed) {
                return $next($request);
            }
        }

        abort(403, 'You are not authorized to access this page.');
    }
}
