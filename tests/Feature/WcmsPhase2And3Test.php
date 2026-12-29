<?php

namespace Tests\Feature;

use App\Models\SeoPage;
use App\Models\User;
use App\Services\WcmsAnalyticsService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\File;
use Tests\TestCase;

class WcmsPhase2And3Test extends TestCase
{
    use RefreshDatabase;

    private function createAdmin(): User
    {
        return User::factory()->create([
            'role' => 'admin',
            'is_admin' => true,
        ]);
    }

    public function test_admin_can_view_seo_and_manage_pages_and_sitemap(): void
    {
        $admin = $this->createAdmin();
        $originalSitemap = File::exists(public_path('sitemap.xml'))
            ? File::get(public_path('sitemap.xml'))
            : null;

        try {
            $this->actingAs($admin)
                ->get('/admin/wcms/seo')
                ->assertOk();

            $this->actingAs($admin)
                ->post('/admin/wcms/seo/pages', [
                    'path' => '/products',
                    'meta_title' => 'Custom Products SEO | JK Sons',
                    'meta_description' => 'Explore natural polished diamonds.',
                    'robots' => 'index, follow',
                ])
                ->assertRedirect();

            $this->assertDatabaseHas(SeoPage::class, ['path' => '/products']);

            $this->get('/products')
                ->assertOk()
                ->assertSee('Custom Products SEO | JK Sons');

            $this->actingAs($admin)
                ->post('/admin/wcms/seo/sitemap')
                ->assertRedirect();

            $this->assertTrue(File::exists(public_path('sitemap.xml')));
            $this->assertStringContainsString('/products', File::get(public_path('sitemap.xml')));
        } finally {
            if ($originalSitemap !== null) {
                File::put(public_path('sitemap.xml'), $originalSitemap);
            }
        }
    }

    public function test_analytics_tracking_and_admin_dashboard(): void
    {
        $admin = $this->createAdmin();

        $this->postJson('/analytics/track', [
            'event_type' => 'pageview',
            'path' => '/products',
            'session_id' => 'sess-123',
        ])->assertCreated();

        $this->postJson('/analytics/track', [
            'event_type' => 'diamond_view',
            'path' => '/products',
            'target_key' => 'OVAL',
            'session_id' => 'sess-123',
        ])->assertCreated();

        $summary = app(WcmsAnalyticsService::class)->getDashboardSummary();
        $this->assertSame(1, $summary['liveVisitors']);
        $this->assertSame(1, $summary['totalPageviews']);
        $this->assertSame('OVAL', $summary['diamondPopularity'][0]->target_key);

        $this->actingAs($admin)
            ->get('/admin/wcms/analytics')
            ->assertOk();
    }
}
