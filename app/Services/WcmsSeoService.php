<?php

namespace App\Services;

use App\Models\Blog;
use App\Models\SeoPage;
use Illuminate\Support\Facades\File;

class WcmsSeoService
{
    public function generateSitemap(): int
    {
        $baseUrl = 'https://www.jk-son.com';
        $urls = [
            $baseUrl.'/',
            $baseUrl.'/our-brand-story',
            $baseUrl.'/products',
            $baseUrl.'/Services',
            $baseUrl.'/blogs',
            $baseUrl.'/contact',
        ];

        SeoPage::query()->pluck('path')->each(function (string $path) use ($baseUrl, &$urls): void {
            $urls[] = $baseUrl.'/'.ltrim($path, '/');
        });

        Blog::query()
            ->where('status', 'published')
            ->pluck('slug')
            ->each(function (string $slug) use ($baseUrl, &$urls): void {
                $urls[] = $baseUrl.'/blogs/'.$slug;
            });

        $urls = array_values(array_unique($urls));

        $xml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n";
        $xml .= "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n";
        foreach ($urls as $url) {
            $escaped = htmlspecialchars($url, ENT_XML1, 'UTF-8');
            $xml .= "    <url>\n        <loc>{$escaped}</loc>\n    </url>\n";
        }
        $xml .= "</urlset>\n";

        File::put(public_path('sitemap.xml'), $xml);

        return count($urls);
    }
}
