<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use App\Models\BlogComment;
use App\Models\BlogLike;
use Carbon\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Display the admin dashboard with blog engagement statistics.
     */
    public function index(): Response
    {
        /*
         * Blog statistics.
         */
        $blogCount = Blog::count();

        $publishedBlogs = Blog::where('status', 'published')
            ->count();

        $draftBlogs = Blog::where('status', 'draft')
            ->count();

        $scheduledBlogs = Blog::where('status', 'scheduled')
            ->count();

        /*
         * Engagement statistics across all blogs.
         */
        $totalLikes = BlogLike::count();

        $totalComments = BlogComment::count();

        $pendingComments = BlogComment::where('status', 'pending')
            ->count();

        $totalViews = Blog::sum('views');

        /*
         * Most-viewed blogs across all creators.
         */
        $mostViewedBlogs = Blog::with('creator:id,name,role')
            ->orderByDesc('views')
            ->orderByDesc('created_at')
            ->take(5)
            ->get([
                'id',
                'user_id',
                'title',
                'slug',
                'views',
                'status',
            ]);

        /*
         * Monthly post growth.
         *
         * Return the current month and previous 11 months.
         * The React chart can display 3, 6, or 12 months.
         * Includes months with zero posts.
         */
        $startDate = Carbon::now()
            ->startOfMonth()
            ->subMonths(11);

        $driver = (new Blog)->getConnection()->getDriverName();
        $selectRaw = $driver === 'sqlite'
            ? "strftime('%Y', created_at) as year, CAST(strftime('%m', created_at) AS INTEGER) as month, COUNT(*) as total"
            : 'YEAR(created_at) as year, MONTH(created_at) as month, COUNT(*) as total';
        $groupByRaw = $driver === 'sqlite'
            ? "strftime('%Y', created_at), strftime('%m', created_at)"
            : 'YEAR(created_at), MONTH(created_at)';

        $postsByMonth = Blog::query()
            ->where('created_at', '>=', $startDate)
            ->selectRaw($selectRaw)
            ->groupByRaw($groupByRaw)
            ->get()
            ->keyBy(
                fn ($item) => $item->year.'-'.$item->month
            );

        $monthlyPosts = collect(range(0, 11))
            ->map(function ($offset) use ($startDate, $postsByMonth) {
                $date = $startDate->copy()->addMonths($offset);

                $key = $date->year.'-'.$date->month;

                return [
                    'month' => $date->format('M'),
                    'year' => $date->year,
                    'total' => (int) (
                        $postsByMonth->get($key)?->total ?? 0
                    ),
                ];
            })
            ->values()
            ->all();

        /*
         * Recent blogs with creator information and engagement counts.
         */
        $recentBlogs = Blog::query()
            ->with('creator:id,name,email,role')
            ->withCount(['likes', 'comments'])
            ->latest()
            ->take(5)
            ->get();

        /*
         * Recent reader comments.
         */
        $recentComments = BlogComment::with('blog')
            ->latest()
            ->take(5)
            ->get();

        /*
         * Send dashboard data to Inertia React.
         */
        return Inertia::render('Admin/Dashboard', [
            // Blog statistics
            'blogCount' => $blogCount,
            'publishedBlogs' => $publishedBlogs,
            'draftBlogs' => $draftBlogs,
            'scheduledBlogs' => $scheduledBlogs,

            // Engagement statistics
            'totalLikes' => $totalLikes,
            'totalComments' => $totalComments,
            'pendingComments' => $pendingComments,
            'totalViews' => $totalViews,

            // Analytics
            'mostViewedBlogs' => $mostViewedBlogs,
            'monthlyPosts' => $monthlyPosts,

            // Recent activity
            'recentBlogs' => $recentBlogs,
            'recentComments' => $recentComments,
        ]);
    }
}
