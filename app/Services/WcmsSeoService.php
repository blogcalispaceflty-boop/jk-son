<?php

namespace App\Services;

use App\Models\Blog;
use App\Models\SeoPage;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Vite;

class WcmsSeoService
{
    private const SITE_URL = 'https://www.jk-son.com';

    private const PAGES = [
        'home' => [
            'JK Sons | Natural Diamond Manufacturer & Wholesaler',
            'Discover JK Sons, a natural diamond manufacturer and wholesale supplier since 1969, offering polished diamonds, fancy shapes and global distribution.',
            'd10.webp',
        ],
        'about' => [
            'Our Story | JK Sons – Diamond Heritage Since 1969',
            'Explore the heritage of JK Sons since 1969. Discover our commitment to diamond craftsmanship, quality, transparency and lasting global relationships.',
            'timeline3.webp',
        ],
        'products' => [
            'Natural Polished & Fancy Shape Diamonds | JK Sons',
            "Explore JK Sons' natural polished diamond collection, featuring round brilliant, oval, pear, emerald, cushion, radiant and other fancy diamond shapes.",
            'product.webp',
        ],
        'services' => [
            'Diamond Manufacturing & Wholesale Services | JK Sons',
            "Discover JK Sons' diamond manufacturing, sourcing, polishing, wholesale distribution and tailored diamond assortment services for global business partners.",
            'mend.webp',
        ],
        'blogs.index' => [
            'Diamond Insights, Education & Industry Updates | JK Sons',
            'Explore diamond education, natural diamond insights, cutting and polishing techniques, diamond shapes and industry updates from JK Sons.',
            'blog.webp',
        ],
        'contact' => [
            'Contact JK Sons | Wholesale Diamond Inquiries',
            'Connect with JK Sons for natural diamond wholesale inquiries, tailored diamond assortments, product requirements and global business partnerships.',
            'contact.webp',
        ],
    ];

    /**
     * @return array{title: string, meta: array<string, string>, canonical: string, schema: array<string, mixed>|null}|null
     */
    public function metadata(string $routeName, ?Blog $blog = null, int $page = 1): ?array
    {
        if ($blog === null && ! isset(self::PAGES[$routeName])) {
            return null;
        }

        $path = $blog
            ? route('blogs.show', ['slug' => $blog->slug], absolute: false)
            : route($routeName, absolute: false);
        $canonical = self::SITE_URL.$path;
        $override = Schema::hasTable('seo_pages')
            ? SeoPage::query()->whereIn('path', $path === '/services' ? [$path, '/Services'] : [$path])
                ->get()->keyBy('path')
            : collect();
        $settings = $override->get($path) ?? $override->get('/Services');

        if ($blog) {
            $title = $blog->seo_title ?: $blog->title.' | JK Sons';
            $description = $blog->seo_description ?: ($blog->excerpt ?: 'Explore natural diamond insights and education from JK Sons.');
            $image = $blog->featured_image
                ? $this->absoluteUrl($blog->featured_image, '/storage/')
                : null;
        } else {
            [$title, $description, $imageFile] = self::PAGES[$routeName];
            $image = $this->assetUrl($imageFile);
        }

        $title = $settings?->meta_title ?: $title;
        $description = $settings?->meta_description ?: $description;
        $image = $settings?->og_image_path ? $this->absoluteUrl($settings->og_image_path) : $image;
        $canonical = $this->canonicalUrl($settings?->canonical_url ?: $canonical);
        if ($routeName === 'blogs.index' && $page > 1 && ! $settings?->canonical_url) {
            $canonical .= '?page='.$page;
        }

        $meta = [
            'description' => $description,
            'robots' => $settings?->robots ?: 'index, follow',
            'og:title' => $title,
            'og:description' => $description,
            'og:type' => $blog ? 'article' : 'website',
            'og:site_name' => 'JK Sons',
            'og:locale' => 'en_US',
            'og:url' => $canonical,
            'twitter:card' => $image ? 'summary_large_image' : 'summary',
            'twitter:site' => '@jksonsdiamond',
            'twitter:title' => $title,
            'twitter:description' => $description,
        ];
        if ($image) {
            $meta['og:image'] = $image;
            $meta['twitter:image'] = $image;
        }
        if ($keywords = $settings?->keywords ?: $blog?->seo_keywords) {
            $meta['keywords'] = $keywords;
        }

        $schema = null;
        if ($blog) {
            $schema = array_filter([
                '@context' => 'https://schema.org',
                '@type' => 'BlogPosting',
                'headline' => $blog->title,
                'description' => $description,
                'image' => $image,
                'datePublished' => $blog->published_at?->toIso8601String(),
                'dateModified' => $blog->updated_at?->toIso8601String(),
                'author' => ['@type' => 'Organization', 'name' => 'JK Sons'],
                'publisher' => [
                    '@type' => 'Organization',
                    '@id' => self::SITE_URL.'/#organization',
                    'name' => 'JK Sons',
                ],
                'mainEntityOfPage' => ['@type' => 'WebPage', '@id' => $canonical],
            ]);
        } elseif ($routeName === 'home') {
            $schema = [
                '@context' => 'https://schema.org',
                '@type' => 'Organization',
                '@id' => self::SITE_URL.'/#organization',
                'name' => 'JK Sons',
                'url' => self::SITE_URL.'/',
                'logo' => $this->assetUrl('logo2.webp'),
                'foundingDate' => '1969',
                'description' => $description,
                'email' => 'info@jk-son.com',
                'contactPoint' => [
                    '@type' => 'ContactPoint',
                    'email' => 'info@jk-son.com',
                    'contactType' => 'sales',
                    'availableLanguage' => ['English'],
                ],
                'sameAs' => array_column(app(WcmsSettingsService::class)->defaultSocial(), 'url'),
            ];
        }

        return compact('title', 'meta', 'canonical', 'schema');
    }

    public function generateSitemap(): int
    {
        $paths = collect(array_keys(self::PAGES))
            ->map(fn (string $route): string => route($route, absolute: false))
            ->concat(Blog::visible()->pluck('slug')->map(
                fn (string $slug): string => route('blogs.show', ['slug' => $slug], absolute: false)
            ));
        $settings = SeoPage::query()->get(['path', 'canonical_url', 'robots'])->keyBy('path');
        $urls = $paths->filter(function (string $path) use ($settings): bool {
            $override = $settings->get($path) ?? ($path === '/services' ? $settings->get('/Services') : null);
            $url = self::SITE_URL.$path;

            return ! preg_match('/\b(noindex|none)\b/i', $override?->robots ?? '')
                && $this->canonicalUrl($override?->canonical_url ?: $url) === $url;
        })->map(fn (string $path): string => self::SITE_URL.$path);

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

    private function canonicalUrl(string $url): string
    {
        return match ($url) {
            self::SITE_URL.'/Services' => self::SITE_URL.'/services',
            self::SITE_URL.'/about' => self::SITE_URL.'/our-brand-story',
            self::SITE_URL.'/blog' => self::SITE_URL.'/blogs',
            default => $url,
        };
    }

    private function absoluteUrl(string $path, string $prefix = '/'): string
    {
        $path = trim($path);
        if (preg_match('~^https?://~i', $path)) {
            return $path;
        }

        $path = ltrim($path, '/');

        return self::SITE_URL.(str_starts_with('/'.$path, $prefix) ? '/' : $prefix).$path;
    }

    private function assetUrl(string $image): string
    {
        return self::SITE_URL.parse_url(Vite::asset('resources/image/'.$image), PHP_URL_PATH);
    }
}
