<?php

namespace Tests\Feature;

use App\Models\Blog;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class MarketingBlogTest extends TestCase
{
    use RefreshDatabase;

    protected User $admin;

    protected User $marketingUser;

    protected function setUp(): void
    {
        parent::setUp();

        $this->admin = User::create([
            'name' => 'Admin User',
            'email' => 'admin@jksons.com',
            'password' => 'password123',
            'role' => 'admin',
            'is_admin' => true,
        ]);

        $this->marketingUser = User::create([
            'name' => 'Marketing Specialist',
            'email' => 'marketing@jksons.com',
            'password' => 'password123',
            'role' => 'marketing',
            'is_admin' => false,
        ]);
    }

    public function test_marketing_user_can_view_marketing_dashboard(): void
    {
        Blog::create([
            'title' => 'Marketing Blog',
            'slug' => 'marketing-blog',
            'content' => 'Content of marketing blog',
            'category' => 'Diamonds',
            'author' => 'Marketing Specialist',
            'user_id' => $this->marketingUser->id,
            'status' => 'published',
            'published_at' => now(),
        ]);

        $response = $this->actingAs($this->marketingUser)->get(route('marketing.dashboard'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page->component('MarketingTeam/Dashboard')
            ->where('blogCount', 1)
            ->where('publishedBlogs', 1)
        );
    }

    public function test_marketing_user_can_view_own_create_page(): void
    {
        $response = $this->actingAs($this->marketingUser)->get(route('marketing.blogs.create'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page->component('MarketingTeam/Blogs/Create')
        );
    }

    public function test_marketing_user_visiting_admin_create_is_redirected_to_marketing_create(): void
    {
        $response = $this->actingAs($this->marketingUser)->get(route('admin.blogs.create'));

        $response->assertRedirect(route('marketing.blogs.create'));
    }

    public function test_marketing_user_can_create_blog_via_marketing_create_endpoint(): void
    {
        $response = $this->actingAs($this->marketingUser)->post(route('marketing.blogs.store'), [
            'title' => 'Exclusive Summer Diamond Collection',
            'excerpt' => 'A showcase of our newest pieces.',
            'content' => '<p>Detailed article content...</p>',
            'category' => 'Collections',
            'status' => 'published',
        ]);

        $response->assertRedirect(route('marketing.dashboard'));

        $this->assertDatabaseHas('blogs', [
            'title' => 'Exclusive Summer Diamond Collection',
            'slug' => 'exclusive-summer-diamond-collection',
            'user_id' => $this->marketingUser->id,
            'author' => 'Marketing Specialist',
            'status' => 'published',
        ]);
    }

    public function test_admin_dashboard_shows_marketing_creator_name(): void
    {
        Blog::create([
            'title' => 'Article by Marketing',
            'slug' => 'article-by-marketing',
            'content' => 'Content here...',
            'category' => 'Jewelry',
            'author' => 'Marketing Specialist',
            'user_id' => $this->marketingUser->id,
            'status' => 'published',
            'published_at' => now(),
        ]);

        $response = $this->actingAs($this->admin)->get(route('admin.dashboard'));

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page->component('Admin/Dashboard')
            ->has('recentBlogs', 1)
            ->where('recentBlogs.0.creator.name', 'Marketing Specialist')
            ->where('recentBlogs.0.creator.role', 'marketing')
        );
    }
}
