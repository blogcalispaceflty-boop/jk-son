<?php

namespace App\Http\Controllers\MarketingTeam;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use App\Models\BlogComment;
use App\Models\BlogLike;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Admin:
     * View analytics for all marketing-created blogs.
     *
     * Marketing:
     * View analytics for their own blogs only.
     */
    public function index(Request $request): Response
    {
        $user = $request->user();

        abort_unless(
            $user && ($user->isAdmin() || $user->isMarketing()),
            403,
            'You are not authorized to view this dashboard.'
        );

        /*
         * Scope all dashboard analytics by role.
         */
        $blogsQuery = Blog::query();

        if ($user->isMarketing()) {
            $blogsQuery->where('user_id', $user->id);
        } else {
            $blogsQuery->whereHas('creator', function ($query) {
                $query->where('role', 'marketing');
            });
        }

        /*
         * Blog statistics.
         */
        $blogCount = (clone $blogsQuery)->count();

        $publishedBlogs = (clone $blogsQuery)
            ->where('status', 'published')
            ->count();

        $draftBlogs = (clone $blogsQuery)
            ->where('status', 'draft')
            ->count();

        $scheduledBlogs = (clone $blogsQuery)
            ->where('status', 'scheduled')
            ->count();

        /*
         * Total views and most viewed articles.
         */
        $totalViews = (clone $blogsQuery)->sum('views');

        $mostViewedBlogs = (clone $blogsQuery)
            ->orderByDesc('views')
            ->orderByDesc('created_at')
            ->take(5)
            ->get([
                'id',
                'title',
                'slug',
                'views',
                'status',
            ]);

        /*
         * Likes and comments for the matching blogs.
         */
        $blogIds = (clone $blogsQuery)->select('blogs.id');

        $totalLikes = BlogLike::whereIn(
            'blog_id',
            clone $blogIds
        )->count();

        $totalComments = BlogComment::whereIn(
            'blog_id',
            clone $blogIds
        )->count();

        $pendingComments = BlogComment::whereIn(
            'blog_id',
            clone $blogIds
        )
            ->where('status', 'pending')
            ->count();

        /*
         * Recent blogs.
         */
        $recentBlogs = Blog::where('user_id', auth()->id())
            ->withCount(['likes', 'comments'])
            ->orderByDesc('created_at')
            ->orderByDesc('id')
            ->get();

        /*
         * Reader Engagement Trend.
         *
         * Requires a blog_views table with:
         * blog_id and created_at.
         *
         * Likes and comments use their model's actual table names.
         */
        $startDate = now()->subDays(29)->startOfDay();

        $viewRows = DB::table('blog_views')
            ->join(
                'blogs',
                'blogs.id',
                '=',
                'blog_views.blog_id'
            )
            ->whereIn(
                'blogs.id',
                clone $blogIds
            )
            ->where('blog_views.created_at', '>=', $startDate)
            ->selectRaw(
                'DATE(blog_views.created_at) as day, COUNT(*) as total'
            )
            ->groupByRaw('DATE(blog_views.created_at)')
            ->pluck('total', 'day');

        $likeTable = (new BlogLike)->getTable();

        $likeRows = BlogLike::query()
            ->join(
                'blogs',
                'blogs.id',
                '=',
                "{$likeTable}.blog_id"
            )
            ->whereIn(
                'blogs.id',
                clone $blogIds
            )
            ->where("{$likeTable}.created_at", '>=', $startDate)
            ->selectRaw(
                "DATE({$likeTable}.created_at) as day, COUNT(*) as total"
            )
            ->groupByRaw("DATE({$likeTable}.created_at)")
            ->pluck('total', 'day');

        $commentTable = (new BlogComment)->getTable();

        $commentRows = BlogComment::query()
            ->join(
                'blogs',
                'blogs.id',
                '=',
                "{$commentTable}.blog_id"
            )
            ->whereIn(
                'blogs.id',
                clone $blogIds
            )
            ->where("{$commentTable}.created_at", '>=', $startDate)
            ->selectRaw(
                "DATE({$commentTable}.created_at) as day, COUNT(*) as total"
            )
            ->groupByRaw("DATE({$commentTable}.created_at)")
            ->pluck('total', 'day');

        /*
         * Fill missing dates with zero so the chart has
         * a continuous 30-day timeline.
         */
        $engagementTrend = collect(range(29, 0))
            ->map(function ($daysAgo) use (
                $viewRows,
                $likeRows,
                $commentRows
            ) {
                $date = now()
                    ->subDays($daysAgo)
                    ->toDateString();

                return [
                    'date' => now()
                        ->subDays($daysAgo)
                        ->format('M d'),

                    'views' => (int) ($viewRows[$date] ?? 0),

                    'likes' => (int) ($likeRows[$date] ?? 0),

                    'comments' => (int) ($commentRows[$date] ?? 0),
                ];
            })
            ->values();

        /*
         * Category Performance.
         *
         * Each category contains total views and total
         * likes + comments for its articles.
         */
        $categoryBlogs = (clone $blogsQuery)
            ->withCount(['likes', 'comments'])
            ->get([
                'id',
                'category',
                'views',
            ]);

        $categoryPerformance = $categoryBlogs
            ->groupBy(function ($blog) {
                return filled($blog->category)
                    ? $blog->category
                    : 'Uncategorized';
            })
            ->map(function ($categoryBlogs, $category) {
                return [
                    'category' => $category,

                    'views' => (int) $categoryBlogs->sum(
                        fn ($blog) => (int) $blog->views
                    ),

                    'engagement' => (int) $categoryBlogs->sum(
                        fn ($blog) => (int) $blog->likes_count
                            + (int) $blog->comments_count
                    ),
                ];
            })
            ->sortByDesc('views')
            ->values();

        /*
         * Return all dashboard data to Inertia.
         */
        return Inertia::render('MarketingTeam/Dashboard', [
            'auth' => [
                'user' => $user,
            ],

            'blogCount' => $blogCount,
            'publishedBlogs' => $publishedBlogs,
            'draftBlogs' => $draftBlogs,
            'scheduledBlogs' => $scheduledBlogs,

            'totalLikes' => $totalLikes,
            'totalComments' => $totalComments,
            'pendingComments' => $pendingComments,

            'totalViews' => $totalViews,
            'mostViewedBlogs' => $mostViewedBlogs,
            'recentBlogs' => $recentBlogs,

            'engagementTrend' => $engagementTrend,
            'categoryPerformance' => $categoryPerformance,

            'isAdminView' => $user->isAdmin(),
        ]);
    }
}
