<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use App\Models\BlogView;
use App\Services\WcmsSeoService;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class BlogController extends Controller
{
    public function __construct(public WcmsSeoService $seo) {}

    public function index(): Response
    {
        $blogs = Blog::visible()
            ->with('creator:id,name')
            ->withCount(['likes', 'approvedComments'])
            ->orderByDesc('published_at')
            ->paginate(9);

        return Inertia::render('Blogs/Index', [
            'blogs' => $blogs,
            'seo' => fn (): ?array => $this->seo->metadata('blogs.index', page: $blogs->currentPage()),
        ]);
    }

    public function show(string $slug): Response
    {
        $blog = Blog::visible()
            ->where('slug', $slug)
            ->firstOrFail();

        // Count only the first view by each logged-in user.
        if (Auth::check()) {
            $view = BlogView::firstOrCreate([
                'blog_id' => $blog->id,
                'user_id' => Auth::id(),
            ]);

            if ($view->wasRecentlyCreated) {
                $blog->increment('views');
            }
        }

        $blog->load('approvedComments');

        $likeCount = $blog->likes()->count();

        $commentCount = $blog->approvedComments()->count();

        $recentBlogs = Blog::visible()
            ->where('id', '!=', $blog->id)
            ->orderByDesc('published_at')
            ->take(3)
            ->get([
                'id',
                'title',
                'slug',
                'excerpt',
                'featured_image',
                'category',
                'published_at',
            ]);

        if (Auth::check()) {
            $userLiked = $blog->likes()
                ->where('user_id', Auth::id())
                ->exists();
        } else {
            $userLiked = $blog->likes()
                ->whereNull('user_id')
                ->where('ip_address', request()->ip())
                ->exists();
        }

        return Inertia::render('Blogs/Show', [
            'blog' => $blog,
            'seo' => fn (): ?array => $this->seo->metadata('blogs.show', $blog),
            'likeCount' => $likeCount,
            'commentCount' => $commentCount,
            'userLiked' => $userLiked,
            'recentBlogs' => $recentBlogs,
        ]);
    }
}
