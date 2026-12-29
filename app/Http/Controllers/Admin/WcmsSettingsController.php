<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Services\WcmsSettingsService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class WcmsSettingsController extends Controller
{
    public function __construct(
        public WcmsSettingsService $wcms
    ) {}

    public function index(): Response
    {
        return Inertia::render('Admin/Wcms/Settings', [
            'social' => $this->wcms->getSocial(),
        ]);
    }

    public function updateSocial(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'social' => ['present', 'array', 'max:50'],
            'social.*' => ['required', 'array'],
            'social.*.name' => ['nullable', 'string', 'max:80'],
            'social.*.url' => [
                'nullable',
                'url:http,https',
                'max:2048',
            ],
            'social.*.visible' => ['required', 'boolean'],
        ]);

        $social = [];

        foreach ($validated['social'] as $platform => $config) {
            if (
                !preg_match('/^[a-z0-9_-]{1,80}$/', (string) $platform) ||
                in_array($platform, [
                    '__proto__',
                    'prototype',
                    'constructor',
                ], true)
            ) {
                throw ValidationException::withMessages([
                    'social' => 'Invalid social media platform name.',
                ]);
            }

            $url = trim($config['url'] ?? '');

            $visible = (bool) $config['visible'];

            if ($visible && $url === '') {
                throw ValidationException::withMessages([
                    "social.{$platform}.url" =>
                        'A URL is required when the platform is visible.',
                ]);
            }

            $social[$platform] = [
                'name' => trim($config['name'] ?? '')
                    ?: ucwords(str_replace(['_', '-'], ' ', $platform)),
                'url' => $url,
                'visible' => $visible,
            ];
        }

        $this->wcms->saveSocial(
            $social,
            $request->user()?->id
        );

        return back()->with(
            'success',
            'Social media settings updated successfully.'
        );
    }
}
