<?php

namespace Tests\Feature;

use App\Models\Blog;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminBlogTest extends TestCase
{
    use RefreshDatabase;

    protected User $admin;

    protected function setUp(): void
    {
        parent::setUp();

        $this->admin = User::create([
            'name' => 'JK Sons Admin',
            'email' => 'jksons@jk.com',
            'password' => '123456',
            'is_admin' => true,
        ]);
    }

    public function test_admin_can_view_dashboard_with_blogs(): void
    {
        Blog::create([
            'title' => 'Test Article',
            'slug' => 'test-article',
            'content' => 'Content here...',
            'category' => 'News',
            'author' => 'Admin',
            'status' => 'published',
            'published_at' => now(),
        ]);

        $response = $this->actingAs($this->admin)->get('/admin/dashboard');

        $response->assertStatus(200);
    }

    public function test_admin_can_create_blog(): void
    {
        $response = $this->actingAs($this->admin)->post('/admin/blogs', [
            'title' => 'New Craftsmanship Story',
            'excerpt' => 'Short summary',
            'content' => 'Full story content here...',
            'category' => 'Insights',
            'author' => 'JK Sons',
            'status' => 'published',
        ]);

        $response->assertRedirect(route('admin.blogs.index'));
        $this->assertDatabaseHas('blogs', [
            'title' => 'New Craftsmanship Story',
            'slug' => 'new-craftsmanship-story',
        ]);
    }

    public function test_admin_can_update_blog(): void
    {
        $blog = Blog::create([
            'title' => 'Initial Title',
            'slug' => 'initial-title',
            'content' => 'Content',
            'category' => 'News',
            'author' => 'Admin',
            'status' => 'draft',
        ]);

        $response = $this->actingAs($this->admin)->put("/admin/blogs/{$blog->id}", [
            'title' => 'Updated Title',
            'excerpt' => 'Updated excerpt',
            'content' => 'Updated content',
            'category' => 'News',
            'author' => 'Admin',
            'status' => 'published',
        ]);

        $response->assertRedirect(route('admin.blogs.index'));
        $this->assertDatabaseHas('blogs', [
            'id' => $blog->id,
            'title' => 'Updated Title',
            'status' => 'published',
        ]);
    }

    public function test_admin_can_delete_blog(): void
    {
        $blog = Blog::create([
            'title' => 'To Be Deleted',
            'slug' => 'to-be-deleted',
            'content' => 'Content',
            'category' => 'News',
            'author' => 'Admin',
            'status' => 'draft',
        ]);

        $response = $this->actingAs($this->admin)->delete("/admin/blogs/{$blog->id}");

        $response->assertRedirect(route('admin.blogs.index'));
        $this->assertDatabaseMissing('blogs', [
            'id' => $blog->id,
        ]);
    }
}
