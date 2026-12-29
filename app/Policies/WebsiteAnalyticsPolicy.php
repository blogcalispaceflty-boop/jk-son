<?php

namespace App\Policies;

use App\Models\User;

class WebsiteAnalyticsPolicy
{
    public function viewAny(User $user, string $permission = 'analytics.view'): bool
    {
        if ($user->isAdmin()) {
            return true;
        }

        if (method_exists($user, 'hasPermissionTo')) {
            try {
                return $user->hasPermissionTo($permission);
            } catch (\Throwable) {
                return false;
            }
        }

        return false;
    }
}
