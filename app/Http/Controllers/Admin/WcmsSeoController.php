<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SeoPage;
use App\Services\WcmsSeoService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class WcmsSeoController extends Controller
{
    public function __construct(public WcmsSeoService $seo) {}

    public function index(): Response
    {
        return Inertia::render('Admin/Wcms/Seo', [
            'seoPages' => SeoPage::query()->orderBy('path')->get(),
        ]);
    }

    public function upsertPage(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'path' => ['required', 'string', 'max:255'],
            'route_name' => ['nullable', 'string', 'max:80'],
            'meta_title' => ['required', 'string', 'max:255'],
            'meta_description' => ['nullable', 'string', 'max:500'],
            'keywords' => ['nullable', 'string', 'max:500'],
            'og_image_path' => ['nullable', 'string', 'max:255'],
            'canonical_url' => ['nullable', 'url', 'max:255'],
            'robots' => ['required', 'string', 'max:64'],
        ]);

        $path = '/'.ltrim($validated['path'], '/');
        if ($path !== '/') {
            $path = rtrim($path, '/');
        }
        $validated['path'] = $path;

        SeoPage::query()->updateOrCreate(['path' => $path], $validated);

        return back()->with('success', 'SEO metadata saved.');
    }

    public function generateSitemap(): RedirectResponse
    {
        $count = $this->seo->generateSitemap();

        return back()->with('success', "Generated sitemap.xml with {$count} URLs.");
    }
}
