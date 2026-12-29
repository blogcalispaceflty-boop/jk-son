<?php

namespace App\Services;

use App\Models\AnalyticsEvent;
use App\Models\AnalyticsSession;
use App\Models\PageView;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\DB;

class WebsiteAnalyticsService
{
    /**
     * Approved public page registry so pages with zero views still appear.
     *
     * @return array<string, array{page_name: string, route_name: string, path: string}>
     */
    public function publicPageRegistry(): array
    {
        return [
            '/' => ['page_name' => 'Home', 'route_name' => 'home', 'path' => '/'],
            '/our-brand-story' => ['page_name' => 'About', 'route_name' => 'about', 'path' => '/our-brand-story'],
            '/products' => ['page_name' => 'Products', 'route_name' => 'products', 'path' => '/products'],
            '/services' => ['page_name' => 'Services', 'route_name' => 'services', 'path' => '/services'],
            '/contact' => ['page_name' => 'Contact', 'route_name' => 'contact', 'path' => '/contact'],
            '/blogs' => ['page_name' => 'Blogs', 'route_name' => 'blogs.index', 'path' => '/blogs'],
        ];
    }

    public function resolvePageName(string $path, ?string $routeName = null): string
    {
        $registry = $this->publicPageRegistry();
        if (isset($registry[$path])) {
            return $registry[$path]['page_name'];
        }

        if ($routeName === 'blogs.show' || str_starts_with($path, '/blogs/')) {
            return 'Blog Details';
        }

        return ucfirst(trim($path, '/')) ?: 'Home';
    }

    /**
     * @return array{preset: string, from: ?Carbon, to: ?Carbon, prev_from: ?Carbon, prev_to: ?Carbon, label: string}
     */
    public function resolveDateRange(string $preset = '30d', ?string $from = null, ?string $to = null): array
    {
        $now = now();

        if ($preset === 'all_time') {
            return [
                'preset' => 'all_time',
                'from' => null,
                'to' => null,
                'prev_from' => null,
                'prev_to' => null,
                'label' => 'All Time',
            ];
        }

        [$start, $end, $label] = match ($preset) {
            'today' => [$now->copy()->startOfDay(), $now->copy()->endOfDay(), 'Today'],
            'yesterday' => [$now->copy()->subDay()->startOfDay(), $now->copy()->subDay()->endOfDay(), 'Yesterday'],
            '7d' => [$now->copy()->subDays(6)->startOfDay(), $now->copy()->endOfDay(), 'Last 7 Days'],
            '90d' => [$now->copy()->subDays(89)->startOfDay(), $now->copy()->endOfDay(), 'Last 90 Days'],
            'this_month' => [$now->copy()->startOfMonth(), $now->copy()->endOfDay(), 'This Month'],
            'last_month' => [$now->copy()->subMonthNoOverflow()->startOfMonth(), $now->copy()->subMonthNoOverflow()->endOfMonth(), 'Last Month'],
            'this_year' => [$now->copy()->startOfYear(), $now->copy()->endOfDay(), 'This Year'],
            'custom' => [
                $from ? Carbon::parse($from)->startOfDay() : $now->copy()->subDays(29)->startOfDay(),
                $to ? Carbon::parse($to)->endOfDay() : $now->copy()->endOfDay(),
                'Custom Range',
            ],
            default => [$now->copy()->subDays(29)->startOfDay(), $now->copy()->endOfDay(), 'Last 30 Days'],
        };

        $seconds = max(1, $start->diffInSeconds($end) + 1);
        $prevEnd = $start->copy()->subSecond();
        $prevStart = $prevEnd->copy()->subSeconds($seconds - 1);

        return [
            'preset' => $preset,
            'from' => $start,
            'to' => $end,
            'prev_from' => $prevStart,
            'prev_to' => $prevEnd,
            'label' => $label,
        ];
    }

    /**
     * @param  array<string, mixed>  $range
     * @return array<string, mixed>
     */
    public function getOverviewData(array $range): array
    {
        $now = now();
        $viewsQuery = $this->applyRange(PageView::query(), 'viewed_at', $range);
        $sessionsQuery = $this->applyRange(AnalyticsSession::query(), 'started_at', $range);
        $conversionsQuery = $this->applyRange(
            AnalyticsEvent::query()->where('event_type', 'conversion'),
            'created_at',
            $range
        );

        $periodViews = (clone $viewsQuery)->count();
        $periodSessions = (clone $sessionsQuery)->count();
        $periodConversions = (clone $conversionsQuery)->count();

        $prevViews = $this->applyPrevRange(PageView::query(), 'viewed_at', $range)?->count();
        $prevSessions = $this->applyPrevRange(AnalyticsSession::query(), 'started_at', $range)?->count();
        $prevConversions = $this->applyPrevRange(
            AnalyticsEvent::query()->where('event_type', 'conversion'),
            'created_at',
            $range
        )?->count();

        $totalTrackedPages = collect(array_keys($this->publicPageRegistry()))
            ->merge(PageView::query()->distinct()->pluck('path'))->unique()->count();

        return [
            'kpis' => [
                'total_views' => [
                    'value' => $periodViews,
                    'change' => $this->percentChange($periodViews, $prevViews),
                ],
                'today_views' => [
                    'value' => PageView::query()->whereBetween('viewed_at', [$now->copy()->startOfDay(), $now->copy()->endOfDay()])->count(),
                    'change' => null,
                ],
                'yesterday_views' => [
                    'value' => PageView::query()->whereBetween('viewed_at', [$now->copy()->subDay()->startOfDay(), $now->copy()->subDay()->endOfDay()])->count(),
                    'change' => null,
                ],
                'week_views' => [
                    'value' => PageView::query()->where('viewed_at', '>=', $now->copy()->startOfWeek())->count(),
                    'change' => null,
                ],
                'month_views' => [
                    'value' => PageView::query()->where('viewed_at', '>=', $now->copy()->startOfMonth())->count(),
                    'change' => null,
                ],
                'year_views' => [
                    'value' => PageView::query()->where('viewed_at', '>=', $now->copy()->startOfYear())->count(),
                    'change' => null,
                ],
                'unique_sessions' => [
                    'value' => $periodSessions,
                    'change' => $this->percentChange($periodSessions, $prevSessions),
                ],
                'tracked_pages' => [
                    'value' => $totalTrackedPages,
                    'change' => null,
                ],
                'active_visitors' => [
                    'value' => AnalyticsSession::query()->where('last_activity_at', '>=', $now->copy()->subMinutes(5))->count(),
                    'change' => null,
                ],
                'avg_views_per_session' => [
                    'value' => $periodSessions > 0 ? round($periodViews / $periodSessions, 2) : 0,
                    'change' => null,
                ],
                'total_inquiries' => [
                    'value' => $periodConversions,
                    'change' => $this->percentChange($periodConversions, $prevConversions),
                ],
                'conversion_rate' => [
                    'value' => $periodSessions > 0 ? round(($periodConversions / $periodSessions) * 100, 2) : 0,
                    'change' => null,
                ],
            ],
            'dailySeries' => $this->getDailyTrafficSeries($range),
            'weeklySeries' => $this->getWeeklyTrafficSeries(),
            'monthlySeries' => $this->getMonthlyTrafficSeries(),
            'hourlyHeatmap' => $this->getHourlyHeatmap($range),
            'topPages' => $this->getPagesBreakdown($range)['rows']->take(6)->values(),
            'browsers' => $this->getBrowserStats($range)['distribution'],
            'devices' => $this->getDeviceStats($range)['devices'],
            'countries' => $this->getGeographyStats($range)['countries']->take(6)->values(),
        ];
    }

    /**
     * @param  array<string, mixed>  $range
     * @return array<string, mixed>
     */
    public function getPagesBreakdown(array $range, string $search = '', string $sortBy = 'total_views', string $sortDir = 'desc'): array
    {
        $now = now();
        $totalViewsInRange = max(1, $this->applyRange(PageView::query(), 'viewed_at', $range)->count());

        $agg = $this->applyRange(PageView::query(), 'viewed_at', $range)
            ->select(
                'path',
                DB::raw('MAX(page_name) as page_name'),
                DB::raw('MAX(route_name) as route_name'),
                DB::raw('COUNT(*) as total_views'),
                DB::raw('COUNT(DISTINCT session_id) as unique_sessions'),
                DB::raw('AVG(engagement_seconds) as avg_engagement'),
                DB::raw('MAX(viewed_at) as last_visited_at')
            )
            ->groupBy('path')
            ->get()
            ->keyBy('path');

        $todayCounts = PageView::query()
            ->whereBetween('viewed_at', [$now->copy()->startOfDay(), $now->copy()->endOfDay()])
            ->select('path', DB::raw('COUNT(*) as views_today'))
            ->groupBy('path')
            ->pluck('views_today', 'path');

        $rows = collect();
        $registry = $this->publicPageRegistry();

        foreach ($registry as $path => $meta) {
            $stat = $agg->get($path);
            $views = (int) ($stat->total_views ?? 0);
            $rows->push([
                'page_name' => $meta['page_name'],
                'route_name' => $meta['route_name'],
                'path' => $path,
                'total_views' => $views,
                'unique_sessions' => (int) ($stat->unique_sessions ?? 0),
                'views_today' => (int) ($todayCounts->get($path) ?? 0),
                'traffic_percent' => $views > 0 ? round(($views / $totalViewsInRange) * 100, 1) : 0,
                'avg_engagement' => (int) round((float) ($stat->avg_engagement ?? 0)),
                'last_visited_at' => $stat?->last_visited_at,
            ]);
        }

        foreach ($agg as $path => $stat) {
            if (isset($registry[$path])) {
                continue;
            }
            $views = (int) $stat->total_views;
            $rows->push([
                'page_name' => $stat->page_name ?: $this->resolvePageName($path, $stat->route_name),
                'route_name' => $stat->route_name ?: 'public',
                'path' => $path,
                'total_views' => $views,
                'unique_sessions' => (int) $stat->unique_sessions,
                'views_today' => (int) ($todayCounts->get($path) ?? 0),
                'traffic_percent' => round(($views / $totalViewsInRange) * 100, 1),
                'avg_engagement' => (int) round((float) $stat->avg_engagement),
                'last_visited_at' => $stat->last_visited_at,
            ]);
        }

        if ($search !== '') {
            $needle = strtolower($search);
            $rows = $rows->filter(fn (array $row): bool => str_contains(strtolower($row['page_name']), $needle)
                || str_contains(strtolower($row['path']), $needle)
                || str_contains(strtolower($row['route_name']), $needle));
        }

        $allowedSorts = ['page_name', 'total_views', 'unique_sessions', 'views_today', 'traffic_percent', 'avg_engagement'];
        $key = in_array($sortBy, $allowedSorts, true) ? $sortBy : 'total_views';
        $rows = $sortDir === 'asc' ? $rows->sortBy($key)->values() : $rows->sortByDesc($key)->values();

        return [
            'rows' => $rows,
            'total_views' => $this->applyRange(PageView::query(), 'viewed_at', $range)->count(),
        ];
    }

    /**
     * @param  array<string, mixed>  $range
     * @return array<string, mixed>
     */
    public function getPageDetails(string $path, array $range): array
    {
        $normalized = '/'.ltrim($path, '/');
        if ($normalized !== '/') {
            $normalized = rtrim($normalized, '/');
        }

        $query = $this->applyRange(PageView::query()->where('path', $normalized), 'viewed_at', $range);
        $totalViews = (clone $query)->count();
        $uniqueSessions = (clone $query)->distinct('session_id')->count('session_id');
        $avgEngagement = (int) round((float) ((clone $query)->avg('engagement_seconds') ?? 0));

        $daily = (clone $query)
            ->select(DB::raw('DATE(viewed_at) as date'), DB::raw('COUNT(*) as views'), DB::raw('COUNT(DISTINCT session_id) as sessions'))
            ->groupBy(DB::raw('DATE(viewed_at)'))
            ->orderBy('date')
            ->get();

        $clicks = $this->applyRange(
            AnalyticsEvent::query()->where('path', $normalized)->where('event_type', '!=', 'pageview'),
            'created_at',
            $range
        )
            ->select('target_key', 'event_type', DB::raw('COUNT(*) as total'))
            ->groupBy('target_key', 'event_type')
            ->orderByDesc('total')
            ->limit(10)
            ->get();

        return [
            'path' => $normalized,
            'page_name' => $this->resolvePageName($normalized),
            'total_views' => $totalViews,
            'unique_sessions' => $uniqueSessions,
            'avg_engagement' => $avgEngagement,
            'daily' => $daily,
            'interactions' => $clicks,
        ];
    }

    /**
     * @param  array<string, mixed>  $range
     * @return array<string, mixed>
     */
    public function getBrowserStats(array $range): array
    {
        $rows = $this->applyRange(PageView::query()->leftJoin('analytics_sessions as s', 's.id', '=', 'page_views.analytics_session_id'), 'page_views.viewed_at', $range)
            ->select('s.browser as name', DB::raw('COUNT(*) as views'), DB::raw('COUNT(DISTINCT page_views.session_id) as sessions'))
            ->groupBy('s.browser')
            ->orderByDesc('views')
            ->get();

        $total = max(1, $rows->sum('views'));
        $distribution = $rows->map(fn ($row): array => [
            'name' => $row->name ?: 'Unknown',
            'views' => (int) $row->views,
            'sessions' => (int) $row->sessions,
            'percent' => round(((int) $row->views / $total) * 100, 1),
        ])->values();

        return ['distribution' => $distribution, 'total_views' => $rows->sum('views')];
    }

    /**
     * @param  array<string, mixed>  $range
     * @return array<string, mixed>
     */
    public function getDeviceStats(array $range): array
    {
        $deviceRows = $this->applyRange(PageView::query()->leftJoin('analytics_sessions as s', 's.id', '=', 'page_views.analytics_session_id'), 'page_views.viewed_at', $range)
            ->select('s.device_type as name', DB::raw('COUNT(*) as views'), DB::raw('COUNT(DISTINCT page_views.session_id) as sessions'))
            ->groupBy('s.device_type')
            ->orderByDesc('views')
            ->get();

        $totalDevices = max(1, $deviceRows->sum('views'));
        $devices = $deviceRows->map(fn ($row): array => [
            'name' => $row->name ?: 'Unknown',
            'views' => (int) $row->views,
            'sessions' => (int) $row->sessions,
            'percent' => round(((int) $row->views / $totalDevices) * 100, 1),
        ])->values();

        $osRows = $this->applyRange(PageView::query()->leftJoin('analytics_sessions as s', 's.id', '=', 'page_views.analytics_session_id'), 'page_views.viewed_at', $range)
            ->select('s.os as name', DB::raw('COUNT(*) as views'), DB::raw('COUNT(DISTINCT page_views.session_id) as sessions'))
            ->groupBy('s.os')
            ->orderByDesc('views')
            ->get();

        $totalOs = max(1, $osRows->sum('views'));
        $operatingSystems = $osRows->map(fn ($row): array => [
            'name' => $row->name ?: 'Unknown',
            'views' => (int) $row->views,
            'sessions' => (int) $row->sessions,
            'percent' => round(((int) $row->views / $totalOs) * 100, 1),
        ])->values();

        return ['devices' => $devices, 'operatingSystems' => $operatingSystems];
    }

    /**
     * @param  array<string, mixed>  $range
     * @return array<string, mixed>
     */
    public function getGeographyStats(array $range): array
    {
        $rows = $this->applyRange(PageView::query()->leftJoin('analytics_sessions as s', 's.id', '=', 'page_views.analytics_session_id'), 'page_views.viewed_at', $range)
            ->select(
                'country_code',
                'country_name',
                DB::raw('MAX(region) as region'),
                DB::raw('MAX(city) as city'),
                DB::raw('COUNT(*) as views'),
                DB::raw('COUNT(DISTINCT page_views.session_id) as sessions')
            )
            ->groupBy('country_code', 'country_name')
            ->orderByDesc('views')
            ->get();

        $total = max(1, $rows->sum('views'));
        $countries = $rows->map(fn ($row): array => [
            'country_code' => $row->country_code ?: 'Unknown',
            'country_name' => $row->country_name ?: 'Unknown',
            'region' => $row->region,
            'city' => $row->city,
            'views' => (int) $row->views,
            'sessions' => (int) $row->sessions,
            'percent' => round(((int) $row->views / $total) * 100, 1),
        ])->values();

        return ['countries' => $countries];
    }

    /**
     * @param  array<string, mixed>  $range
     * @return array<string, mixed>
     */
    public function getTrafficSourceStats(array $range): array
    {
        $sources = $this->applyRange(AnalyticsSession::query(), 'started_at', $range)
            ->select('traffic_source as name', DB::raw('COUNT(*) as sessions'), DB::raw('COALESCE(SUM(views_count), COUNT(*)) as views'))
            ->groupBy('traffic_source')
            ->orderByDesc('sessions')
            ->get();

        $referrers = $this->applyRange(AnalyticsSession::query()->whereNotNull('referrer_domain'), 'started_at', $range)
            ->select('referrer_domain as domain', DB::raw('COUNT(*) as sessions'), DB::raw('COALESCE(SUM(views_count), COUNT(*)) as views'))
            ->groupBy('referrer_domain')
            ->orderByDesc('sessions')
            ->limit(15)
            ->get();

        $campaigns = $this->applyRange(AnalyticsSession::query()->whereNotNull('utm_campaign'), 'started_at', $range)
            ->select('utm_source', 'utm_medium', 'utm_campaign', DB::raw('COUNT(*) as sessions'))
            ->groupBy('utm_source', 'utm_medium', 'utm_campaign')
            ->orderByDesc('sessions')
            ->limit(15)
            ->get();

        return [
            'sources' => $sources,
            'referrers' => $referrers,
            'campaigns' => $campaigns,
        ];
    }

    /**
     * @param  array<string, mixed>  $range
     * @return array<string, mixed>
     */
    public function getClickStats(array $range): array
    {
        $events = $this->applyRange(
            AnalyticsEvent::query()->whereNotIn('event_type', ['pageview', 'conversion']),
            'created_at',
            $range
        );

        $topTargets = (clone $events)
            ->select('target_key', 'event_type', DB::raw('MAX(label) as label'), DB::raw('COUNT(*) as total'))
            ->groupBy('target_key', 'event_type')
            ->orderByDesc('total')
            ->limit(20)
            ->get();

        $byPage = (clone $events)
            ->select('path', DB::raw('COUNT(*) as total'))
            ->groupBy('path')
            ->orderByDesc('total')
            ->limit(15)
            ->get();

        return [
            'total_clicks' => (clone $events)->where('event_type', 'click')->count(),
            'total_interactions' => (clone $events)->count(),
            'topTargets' => $topTargets,
            'byPage' => $byPage,
        ];
    }

    /**
     * @param  array<string, mixed>  $range
     * @return array<string, mixed>
     */
    public function getConversionStats(array $range): array
    {
        $totalSessions = $this->applyRange(AnalyticsSession::query(), 'started_at', $range)->count();
        $contactViews = $this->applyRange(PageView::query()->where('path', '/contact'), 'viewed_at', $range)
            ->distinct('session_id')
            ->count('session_id');
        $inquiries = $this->applyRange(
            AnalyticsEvent::query()->where('event_type', 'conversion'),
            'created_at',
            $range
        )->count();

        $dailyConversions = $this->applyRange(
            AnalyticsEvent::query()->where('event_type', 'conversion'),
            'created_at',
            $range
        )
            ->select(DB::raw('DATE(created_at) as date'), DB::raw('COUNT(*) as total'))
            ->groupBy(DB::raw('DATE(created_at)'))
            ->orderBy('date')
            ->get();

        return [
            'funnel' => [
                ['stage' => 'Total Visitor Sessions', 'count' => $totalSessions],
                ['stage' => 'Visited Contact Page', 'count' => $contactViews],
                ['stage' => 'Submitted Inquiry', 'count' => $inquiries],
            ],
            'total_inquiries' => $inquiries,
            'conversion_rate' => $totalSessions > 0 ? round(($inquiries / $totalSessions) * 100, 2) : 0,
            'dailyConversions' => $dailyConversions,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function getLiveVisitors(): array
    {
        $cutoff = now()->subMinutes(5);
        $sessions = AnalyticsSession::query()
            ->where('last_activity_at', '>=', $cutoff)
            ->orderByDesc('last_activity_at')
            ->limit(50)
            ->get()
            ->map(fn (AnalyticsSession $s): array => [
                'id' => $s->id,
                'session_id' => substr($s->session_id, 0, 12),
                'last_path' => $s->last_path,
                'country_code' => $s->country_code,
                'country_name' => $s->country_name,
                'city' => $s->city,
                'browser' => $s->browser,
                'device_type' => $s->device_type,
                'os' => $s->os,
                'views_count' => $s->views_count,
                'started_at' => $s->started_at?->toIso8601String(),
                'last_activity_at' => $s->last_activity_at?->toIso8601String(),
                'duration_seconds' => $s->started_at && $s->last_activity_at
                    ? max($s->duration_seconds, (int) $s->started_at->diffInSeconds($s->last_activity_at))
                    : $s->duration_seconds,
            ]);

        return [
            'active_count' => AnalyticsSession::query()->where('last_activity_at', '>=', $cutoff)->count(),
            'visitors' => $sessions,
            'checked_at' => now()->toIso8601String(),
        ];
    }

    /**
     * @param  array<string, mixed>  $range
     */
    private function getDailyTrafficSeries(array $range)
    {
        return $this->applyRange(PageView::query(), 'viewed_at', $range)
            ->select(
                DB::raw('DATE(viewed_at) as date'),
                DB::raw('COUNT(*) as views'),
                DB::raw('COUNT(DISTINCT session_id) as sessions')
            )
            ->groupBy(DB::raw('DATE(viewed_at)'))
            ->orderBy('date')
            ->get();
    }

    private function getWeeklyTrafficSeries()
    {
        return PageView::query()
            ->where('viewed_at', '>=', now()->subWeeks(7)->startOfWeek())->orderBy('viewed_at')
            ->get(['viewed_at', 'session_id'])
            ->groupBy(fn (PageView $pv): string => $pv->viewed_at->startOfWeek()->format('M d'))
            ->map(fn ($group, string $week): array => [
                'week' => $week,
                'views' => $group->count(),
                'sessions' => $group->pluck('session_id')->unique()->count(),
            ])
            ->values();
    }

    private function getMonthlyTrafficSeries()
    {
        return PageView::query()
            ->where('viewed_at', '>=', now()->subMonthsNoOverflow(11)->startOfMonth())->orderBy('viewed_at')
            ->get(['viewed_at', 'session_id'])
            ->groupBy(fn (PageView $pv): string => $pv->viewed_at->format('M Y'))
            ->map(fn ($group, string $month): array => [
                'month' => $month,
                'views' => $group->count(),
                'sessions' => $group->pluck('session_id')->unique()->count(),
            ])
            ->values();
    }

    /**
     * @param  array<string, mixed>  $range
     * @return array<int, array{hour: string, views: int}>
     */
    private function getHourlyHeatmap(array $range): array
    {
        $counts = $this->applyRange(PageView::query(), 'viewed_at', $range)
            ->get(['viewed_at'])
            ->groupBy(fn (PageView $pv): int => (int) $pv->viewed_at->format('G'))
            ->map->count();

        $hours = [];
        for ($h = 0; $h < 24; $h++) {
            $hours[] = [
                'hour' => str_pad((string) $h, 2, '0', STR_PAD_LEFT).':00',
                'views' => (int) ($counts->get($h) ?? 0),
            ];
        }

        return $hours;
    }

    /**
     * @param  array<string, mixed>  $range
     */
    private function applyRange(Builder $query, string $column, array $range): Builder
    {
        if ($range['from'] && $range['to']) {
            $query->whereBetween($column, [$range['from'], $range['to']]);
        }

        return $query;
    }

    /**
     * @param  array<string, mixed>  $range
     */
    private function applyPrevRange(Builder $query, string $column, array $range): ?Builder
    {
        if (! $range['prev_from'] || ! $range['prev_to']) {
            return null;
        }

        return $query->whereBetween($column, [$range['prev_from'], $range['prev_to']]);
    }

    public function getInteractionReport(array $range, string $category): array
    {
        $query = $this->applyRange(AnalyticsEvent::query(), 'created_at', $range);
        match ($category) {
            'social' => $query->where('event_type', 'click')->where('target_key', 'like', 'social:%'),
            'buttons' => $query->where('event_type', 'click'),
            'diamonds' => $query->where('event_type', 'diamond_view'),
            'videos' => $query->whereIn('event_type', ['video_play', 'video_complete']),
            'offices' => $query->where('event_type', 'office_select'),
            default => $query->whereNotIn('event_type', ['conversion', 'pageview']),
        };

        return [
            'total' => (clone $query)->count(),
            'targets' => (clone $query)->select('target_key', 'event_type', DB::raw('MAX(label) as label'), DB::raw('COUNT(*) as total'))->groupBy('target_key', 'event_type')->orderByDesc('total')->limit(100)->get(),
            'pages' => (clone $query)->select('path', DB::raw('COUNT(*) as total'))->groupBy('path')->orderByDesc('total')->limit(100)->get(),
            'daily' => (clone $query)->selectRaw('DATE(created_at) as date, COUNT(*) as total')->groupByRaw('DATE(created_at)')->orderBy('date')->get(),
        ];
    }

    public function getVisitorReport(array $range): array
    {
        $sessions = $this->applyRange(AnalyticsSession::query(), 'started_at', $range);
        $views = $this->applyRange(PageView::query(), 'viewed_at', $range);
        $visitors = (clone $sessions)->whereNotNull('visitor_hash')->select('visitor_hash')->selectRaw('MIN(started_at) as first_in_range')->groupBy('visitor_hash');
        $returning = DB::query()->fromSub($visitors, 'v')->whereExists(function ($q) {
            $q->selectRaw('1')->from('analytics_sessions as history')->whereColumn('history.visitor_hash', 'v.visitor_hash')->whereColumn('history.started_at', '<', 'v.first_in_range');
        })->count();
        $unique = (clone $sessions)->whereNotNull('visitor_hash')->distinct()->count('visitor_hash');

        return ['sessions' => (clone $sessions)->count(), 'unique_browsers' => $unique, 'returning_browsers' => $returning, 'new_browsers' => max(0, $unique - $returning), 'avg_engagement' => round((float) (clone $views)->avg('engagement_seconds'), 1), 'pages' => $this->getPagesBreakdown($range)['rows']];
    }

    private function percentChange(int|float $current, int|float|null $previous): ?float
    {
        if ($previous === null) {
            return null;
        }
        if ($previous == 0) {
            return $current > 0 ? 100.0 : 0.0;
        }

        return round((($current - $previous) / $previous) * 100, 1);
    }
}
