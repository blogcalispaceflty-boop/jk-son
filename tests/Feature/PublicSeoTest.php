<?php

namespace Tests\Feature;

use App\Models\SeoPage;
use App\Services\WcmsSeoService;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use PHPUnit\Framework\Attributes\TestWith;
use Tests\TestCase;

class PublicSeoTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();

        config(['inertia.ssr.enabled' => false]);
    }

    #[TestWith(['/', 'https://www.jk-son.com/', 'JK Sons | Natural Diamond Manufacturer &amp; Wholesaler'])]
    #[TestWith(['/our-brand-story', 'https://www.jk-son.com/our-brand-story', 'Our Story | JK Sons – Diamond Heritage Since 1969'])]
    #[TestWith(['/services?utm_source=search', 'https://www.jk-son.com/services', 'Diamond Manufacturing &amp; Wholesale Services | JK Sons'])]
    public function test_public_pages_send_indexable_metadata_in_the_document_head(string $path, string $canonical, string $title): void
    {
        $response = $this->get($path);

        $response->assertOk()
            ->assertSee('<title data-inertia="">'.$title.'</title>', false)
            ->assertSee('name="description" content="', false)
            ->assertSee('rel="canonical" href="'.$canonical.'"', false)
            ->assertSee('property="og:image" content="https://www.jk-son.com/build/assets/', false);
    }

    #[TestWith(['/Services', '/services'])]
    #[TestWith(['/about', '/our-brand-story'])]
    #[TestWith(['/blog', '/blogs'])]
    public function test_legacy_paths_redirect_permanently_to_the_canonical_route(string $oldPath, string $canonicalPath): void
    {
        $this->get($oldPath)->assertMovedPermanently()->assertRedirect($canonicalPath);
    }

    public function test_existing_wcms_settings_remain_effective_on_the_services_route(): void
    {
        $this->artisan('migrate', [
            '--path' => 'database/migrations/2026_12_15_130822_create_seo_and_analytics_tables.php',
        ])->assertSuccessful();
        SeoPage::query()->create([
            'path' => '/Services',
            'meta_title' => 'Custom Services | JK Sons',
            'meta_description' => 'Custom diamond services description.',
            'canonical_url' => 'https://www.jk-son.com/Services',
            'robots' => 'noindex, follow',
        ]);

        $this->get('/services')->assertOk()
            ->assertSee('<title data-inertia="">Custom Services | JK Sons</title>', false)
            ->assertSee('name="description" content="Custom diamond services description."', false)
            ->assertSee('name="robots" content="noindex, follow"', false)
            ->assertSee('rel="canonical" href="https://www.jk-son.com/services"', false);
    }

    public function test_published_article_metadata_uses_its_canonical_url_and_featured_image(): void
    {
        $this->artisan('migrate', ['--path' => [
            'database/migrations/2026_10_01_220410_create_blogs_table.php',
            'database/migrations/2026_10_06_113011_create_blog_likes_table.php',
            'database/migrations/2026_10_06_113012_create_blog_comments_table.php',
            'database/migrations/2026_10_09_144048_add_seo_fields_to_blogs_table.php',
        ]])->assertSuccessful();
        DB::table('blogs')->insert([
            'title' => 'Diamond cutting',
            'slug' => 'diamond-cutting',
            'content' => '<p>Diamond cutting and polishing.</p>',
            'status' => 'published',
            'featured_image' => '/storage/blogs/diamonds.webp',
            'seo_description' => 'How diamonds are cut & polished.',
        ]);

        $this->get('/blogs/diamond-cutting')->assertOk()
            ->assertSee('<title data-inertia="">Diamond cutting | JK Sons</title>', false)
            ->assertSee('name="description" content="How diamonds are cut &amp; polished."', false)
            ->assertSee('rel="canonical" href="https://www.jk-son.com/blogs/diamond-cutting"', false)
            ->assertSee('property="og:image" content="https://www.jk-son.com/storage/blogs/diamonds.webp"', false)
            ->assertSee('"@type":"BlogPosting"', false);
    }

    public function test_sitemap_only_contains_indexable_canonical_pages_and_visible_articles(): void
    {
        $this->artisan('migrate', ['--path' => [
            'database/migrations/2026_10_01_220410_create_blogs_table.php',
            'database/migrations/2026_10_06_000000_change_blogs_status_to_string.php',
            'database/migrations/2026_12_15_130822_create_seo_and_analytics_tables.php',
        ]])->assertSuccessful();
        $this->freezeTime();
        DB::table('blogs')->insert([
            ['title' => 'Published article', 'slug' => 'published', 'content' => 'Visible', 'status' => 'published', 'published_at' => now()],
            ['title' => 'Scheduled article', 'slug' => 'scheduled', 'content' => 'Visible', 'status' => 'scheduled', 'published_at' => now()->subDay()],
            ['title' => 'Future article', 'slug' => 'future', 'content' => 'Hidden', 'status' => 'scheduled', 'published_at' => now()->addDay()],
        ]);
        SeoPage::query()->create([
            'path' => '/products',
            'meta_title' => 'Private collection',
            'robots' => 'noindex, follow',
        ]);
        $publicDisk = Storage::fake('local');
        $this->app->usePublicPath($publicDisk->path(''));

        $count = app(WcmsSeoService::class)->generateSitemap();

        $xml = $publicDisk->get('sitemap.xml');
        $this->assertSame(7, $count);
        $this->assertStringContainsString('<loc>https://www.jk-son.com/services</loc>', $xml);
        $this->assertStringContainsString('<loc>https://www.jk-son.com/blogs/published</loc>', $xml);
        $this->assertStringContainsString('<loc>https://www.jk-son.com/blogs/scheduled</loc>', $xml);
        $this->assertStringNotContainsString('<loc>https://www.jk-son.com/blogs/future</loc>', $xml);
        $this->assertStringNotContainsString('<loc>https://www.jk-son.com/products</loc>', $xml);
    }
}
