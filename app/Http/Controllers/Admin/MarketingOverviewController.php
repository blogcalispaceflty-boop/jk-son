<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class MarketingOverviewController extends Controller
{
    /**
     * Display marketing-team analytics and blogs.
     *
     * Blog filters are applied to the database query BEFORE pagination,
     * so filtering works across every matching marketing blog.
     */
    public function index(Request $request): Response
    {
        /*
        |--------------------------------------------------------------------------
        | Marketing Members
        |--------------------------------------------------------------------------
        */

        $members = User::query()
            ->where('role', 'marketing')
            ->withCount('blogs')
            ->orderBy('name')
            ->get()
            ->map(function (User $member) {
                return [
                    'id' => $member->id,
                    'name' => $member->name,
                    'email' => $member->email,
                    'total_blogs' => (int) $member->blogs_count,
                    'created_at' => $member->created_at,
                ];
            });

        /*
        |--------------------------------------------------------------------------
        | Base Query: Blogs Created by Marketing Members
        |--------------------------------------------------------------------------
        */

        $marketingBlogs = Blog::query()
            ->whereHas('user', function (Builder $query) {
                $query->where('role', 'marketing');
            });

        /*
        |--------------------------------------------------------------------------
        | Overall Dashboard Statistics
        |--------------------------------------------------------------------------
        | These remain overall marketing-team totals, independent of filters.
        */

        $stats = [
            'totalMembers' => $members->count(),

            'totalBlogs' => (clone $marketingBlogs)->count(),

            'publishedBlogs' => (clone $marketingBlogs)
                ->where('status', 'published')
                ->count(),

            'draftBlogs' => (clone $marketingBlogs)
                ->where('status', 'draft')
                ->count(),

            'scheduledBlogs' => (clone $marketingBlogs)
                ->where('status', 'scheduled')
                ->count(),

            'totalViews' => (int) (clone $marketingBlogs)
                ->sum('views'),

            'totalLikes' => (int) (clone $marketingBlogs)
                ->withCount('likes')
                ->get()
                ->sum('likes_count'),

            'totalComments' => (int) (clone $marketingBlogs)
                ->withCount('approvedComments')
                ->get()
                ->sum('approved_comments_count'),
        ];

        /*
        |--------------------------------------------------------------------------
        | Read and Normalize Filters
        |--------------------------------------------------------------------------
        */

        $search = trim((string) $request->query('search', ''));

        $status = strtolower(
            trim((string) $request->query('status', 'all'))
        );

        $category = trim(
            (string) $request->query('category', 'all')
        );

        $creator = trim(
            (string) $request->query('creator', 'all')
        );

        $allowedStatuses = [
            'published',
            'draft',
            'scheduled',
        ];

        if (! in_array($status, $allowedStatuses, true)) {
            $status = 'all';
        }

        /*
        |--------------------------------------------------------------------------
        | Apply Filters Before Pagination
        |--------------------------------------------------------------------------
        */

        $filteredBlogs = clone $marketingBlogs;

        // Search blog title, category, excerpt, ID, and creator information.
        if ($search !== '') {
            $filteredBlogs->where(function (Builder $query) use ($search) {
                $like = '%' . $search . '%';

                $query
                    ->where('title', 'like', $like)
                    ->orWhere('category', 'like', $like)
                    ->orWhere('excerpt', 'like', $like)
                    ->orWhere('id', 'like', $like)
                    ->orWhereHas('user', function (Builder $userQuery) use ($like) {
                        $userQuery
                            ->where('name', 'like', $like)
                            ->orWhere('email', 'like', $like);
                    });
            });
        }

        // Filter by publication status.
        if ($status !== 'all') {
            $filteredBlogs->where('status', $status);
        }

        // Filter by category.
        if ($category !== '' && $category !== 'all') {
            $filteredBlogs->where('category', $category);
        }

        // Creator values from the React filter use the format "id:123".
        if (
            $creator !== ''
            && $creator !== 'all'
            && preg_match('/^id:(\d+)$/', $creator, $matches)
        ) {
            $creatorId = (int) $matches[1];

            $filteredBlogs->where('user_id', $creatorId);
        }

        /*
        |--------------------------------------------------------------------------
        | Filtered Statistics
        |--------------------------------------------------------------------------
        | These statistics describe ALL matching blogs, not only the current
        | page. They are provided separately so the React page can use them
        | when its filters are active.
        */

        $filteredStats = [
            'totalBlogs' => (clone $filteredBlogs)->count(),

            'publishedBlogs' => (clone $filteredBlogs)
                ->where('status', 'published')
                ->count(),

            'draftBlogs' => (clone $filteredBlogs)
                ->where('status', 'draft')
                ->count(),

            'scheduledBlogs' => (clone $filteredBlogs)
                ->where('status', 'scheduled')
                ->count(),

            'totalViews' => (int) (clone $filteredBlogs)
                ->sum('views'),

            'totalLikes' => (int) (clone $filteredBlogs)
                ->withCount('likes')
                ->get()
                ->sum('likes_count'),

            'totalComments' => (int) (clone $filteredBlogs)
                ->withCount('approvedComments')
                ->get()
                ->sum('approved_comments_count'),
        ];

        /*
        |--------------------------------------------------------------------------
        | Paginated Marketing Blogs
        |--------------------------------------------------------------------------
        | IMPORTANT: paginate AFTER applying every filter.
        */

        $blogs = (clone $filteredBlogs)
            ->with('user:id,name,email')
            ->withCount([
                'likes',
                'approvedComments',
            ])
            ->orderByDesc('created_at')
            ->orderByDesc('id')
            ->paginate(10)
            ->withQueryString()
            ->through(function (Blog $blog) {
                return [
                    'id' => $blog->id,
                    'title' => $blog->title,
                    'slug' => $blog->slug,
                    'excerpt' => $blog->excerpt,
                    'category' => $blog->category,
                    'status' => $blog->status,
                    'author' => $blog->author,
                    'featured_image' => $blog->featured_image,
                    'created_at' => $blog->created_at,
                    'published_at' => $blog->published_at,

                    'views' => (int) ($blog->views ?? 0),

                    'likes_count' => (int) $blog->likes_count,

                    'approved_comments_count' => (int) $blog->approved_comments_count,

                    'user' => $blog->user
                        ? [
                            'id' => $blog->user->id,
                            'name' => $blog->user->name,
                            'email' => $blog->user->email,
                        ]
                        : null,
                ];
            });

        /*
        |--------------------------------------------------------------------------
        | Render Inertia Page
        |--------------------------------------------------------------------------
        */

        return Inertia::render('Admin/MarketingOverview', [
            'stats' => $stats,

            'filteredStats' => $filteredStats,

            'members' => $members,

            'blogs' => $blogs,

            'filters' => [
                'search' => $search,
                'status' => $status,
                'category' => $category !== '' ? $category : 'all',
                'creator' => $creator !== '' ? $creator : 'all',
            ],
        ]);
    }
}
