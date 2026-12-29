<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

class AnalyticsPermissionSeeder extends Seeder
{
    /**
     * @var array<int, string>
     */
    public const PERMISSIONS = [
        'analytics.view',
        'analytics.pages.view',
        'analytics.geography.view',
        'analytics.devices.view',
        'analytics.events.view',
        'analytics.conversions.view',
        'analytics.live.view',
        'analytics.export',
    ];

    public function run(): void
    {
        app(PermissionRegistrar::class)->forgetCachedPermissions();

        foreach (self::PERMISSIONS as $permission) {
            Permission::query()->firstOrCreate([
                'name' => $permission,
                'guard_name' => 'web',
            ]);
        }

        $adminRole = Role::query()->firstOrCreate([
            'name' => 'admin',
            'guard_name' => 'web',
        ]);
        $adminRole->givePermissionTo(self::PERMISSIONS);

        $marketingRole = Role::query()->firstOrCreate([
            'name' => 'marketing',
            'guard_name' => 'web',
        ]);
        $marketingRole->givePermissionTo(['analytics.view', 'analytics.pages.view']);
    }
}
