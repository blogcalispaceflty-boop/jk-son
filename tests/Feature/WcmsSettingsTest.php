<?php

namespace Tests\Feature;

use App\Models\User;
use App\Services\WcmsSettingsService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class WcmsSettingsTest extends TestCase
{
    use RefreshDatabase;

    private function createAdmin(): User
    {
        return User::factory()->create([
            'role' => 'admin',
            'is_admin' => true,
        ]);
    }

    public function test_non_admin_cannot_access_wcms_studio(): void
    {
        $user = User::factory()->create(['role' => 'user', 'is_admin' => false]);

        $this->actingAs($user)
            ->get('/admin/wcms')
            ->assertForbidden();
    }

    public function test_admin_can_view_wcms_studio(): void
    {
        $admin = $this->createAdmin();

        $this->actingAs($admin)
            ->get('/admin/wcms')
            ->assertOk();
    }

    public function test_admin_can_update_social_links_and_visibility(): void
    {
        $admin = $this->createAdmin();

        $payload = [
            'social' => [
                'instagram' => ['url' => 'https://instagram.com/jksons-new', 'visible' => true],
                'youtube' => ['url' => 'https://youtube.com/@jksons', 'visible' => false],
                'facebook' => ['url' => '', 'visible' => false],
                'x' => ['url' => 'https://x.com/jksonsdiamond', 'visible' => true],
                'linkedin' => ['url' => 'https://linkedin.com/company/jksons', 'visible' => true],
            ],
        ];

        $this->actingAs($admin)
            ->put('/admin/wcms/social', $payload)
            ->assertRedirect();

        $social = app(WcmsSettingsService::class)->getSocial();
        $this->assertSame('https://instagram.com/jksons-new', $social['instagram']['url']);
        $this->assertFalse($social['youtube']['visible']);
        $this->assertTrue($social['linkedin']['visible']);

        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (AssertableInertia $page) => $page
                ->where('wcms.social.linkedin.url', 'https://linkedin.com/company/jksons')
                ->where('wcms.social.linkedin.visible', true)
                ->where('wcms.social.youtube.visible', false)
            );
    }
}
