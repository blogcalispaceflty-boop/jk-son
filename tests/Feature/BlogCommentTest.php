<?php

namespace Tests\Feature;

use App\Models\Blog;
use App\Models\BlogComment;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BlogCommentTest extends TestCase
{
    use RefreshDatabase;

    public function test_submitted_comment_is_immediately_approved_and_visible(): void
    {
        $user = User::factory()->create();

        $blog = Blog::create([
            'title' => 'Test Blog Post',
            'slug' => 'test-blog-post',
            'excerpt' => 'Short excerpt',
            'content' => 'Full blog content here.',
            'category' => 'News',
            'author' => 'Admin',
            'user_id' => $user->id,
            'status' => 'published',
            'published_at' => now(),
        ]);

        $response = $this->actingAs($user)
            ->from("/blogs/{$blog->slug}")
            ->post(route('blogs.comments.store', $blog), [
                'name' => 'Jane Doe',
                'email' => 'jane@example.com',
                'comment' => 'Great article, thanks for sharing!',
            ]);

        $response->assertRedirect("/blogs/{$blog->slug}");
        $response->assertSessionHas('success', 'Your comment has been posted successfully.');

        $this->assertDatabaseHas('blog_comments', [
            'blog_id' => $blog->id,
            'user_id' => $user->id,
            'name' => 'Jane Doe',
            'email' => 'jane@example.com',
            'comment' => 'Great article, thanks for sharing!',
            'status' => 'approved',
        ]);

        $this->assertSame(1, $blog->approvedComments()->count());
        $this->assertSame('approved', BlogComment::first()->status);
    }
}
