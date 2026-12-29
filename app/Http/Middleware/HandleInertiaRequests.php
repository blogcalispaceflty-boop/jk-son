<?php

namespace App\Http\Middleware;

use App\Models\SeoPage;
use App\Services\WcmsSettingsService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    public function __construct(public WcmsSettingsService $wcms) {}

    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),

            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],

            'auth' => [
                'user' => fn () => $request->user()
                    ? [
                        'id' => $request->user()->id,
                        'name' => $request->user()->name,
                        'email' => $request->user()->email,
                        'role' => $request->user()->role,
                        'is_admin' => (bool) $request->user()->is_admin,
                        'permissions' => $request->user()->isAdmin()
                            ? \Database\Seeders\AnalyticsPermissionSeeder::PERMISSIONS
                            : (method_exists($request->user(), 'getAllPermissions')
                                ? $request->user()->getAllPermissions()->pluck('name')->values()->all()
                                : []),
                    ]
                    : null,
            ],

            'wcms' => fn (): array => [
                'social' => $this->wcms->getSocial(),
                'seo' => $this->resolveSeoForRequest($request),
            ],
        ];
    }

    /**
     * @return array<string, mixed>|null
     */
    private function resolveSeoForRequest(Request $request): ?array
    {
        if (! Schema::hasTable('seo_pages')) {
            return null;
        }

        $path = '/'.ltrim($request->getPathInfo(), '/');
        if ($path !== '/') {
            $path = rtrim($path, '/');
        }

        $seo = SeoPage::query()->where('path', $path)->first();

        return $seo ? [
            'meta_title' => $seo->meta_title,
            'meta_description' => $seo->meta_description,
            'keywords' => $seo->keywords,
            'og_image_path' => $seo->og_image_path,
            'canonical_url' => $seo->canonical_url,
            'robots' => $seo->robots,
        ] : null;
    }
}
