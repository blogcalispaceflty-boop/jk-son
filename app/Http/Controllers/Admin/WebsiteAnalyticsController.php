<?php
namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Policies\WebsiteAnalyticsPolicy;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class WebsiteAnalyticsController extends Controller
{
    private function authorizeReport(Request $request): void
    {
        abort_unless($request->user() && app(WebsiteAnalyticsPolicy::class)->viewAny($request->user(), 'analytics.view'), 403);
    }

    private function period(Request $request): string
    {
        return $request->validate(['period' => 'sometimes|in:today,7d,30d,90d,all_time'])['period'] ?? '30d';
    }

    private function start(string $period, $now)
    {
        return match ($period) {
            'today' => $now->copy()->startOfDay(), '7d' => $now->copy()->subDays(6)->startOfDay(),
            '30d' => $now->copy()->subDays(29)->startOfDay(), '90d' => $now->copy()->subDays(89)->startOfDay(), default => null,
        };
    }

    private function range($query, string $column, string $period, $now)
    {
        $query->where($column, '<=', $now);
        if ($start = $this->start($period, $now)) $query->where($column, '>=', $start);
        return $query;
    }

    private function pagesQuery()
    {
        return DB::table('page_views as p')->whereNotNull('p.ip_hash')->whereNotNull('p.ip_view_key');
    }

    private function visitorsQuery()
    {
        return DB::query()->fromSub($this->pagesQuery()->select('p.ip_hash')->selectRaw('MIN(p.viewed_at) as started_at')->groupBy('p.ip_hash'), 's');
    }

    public function index(Request $request)
    {
        $this->authorizeReport($request);
        $period = $this->period($request);
        $now = now();
        $base = $this->pagesQuery();
        $query = $this->range(clone $base, 'p.viewed_at', $period, $now);
        $visitors = $this->range($this->visitorsQuery(), 's.started_at', 'all_time', $now);
        $today = $this->range(clone $base, 'p.viewed_at', 'today', $now);
        $todayVisitors = $this->range(clone $visitors, 's.started_at', 'today', $now);
        $report = $this->distributions($query);
        $report['trend'] = $this->trend($base, $period, $now, true);
        return Inertia::render('Admin/WebsiteAnalytics/Index', array_merge($report, [
            'period' => $period,
            'totalViews' => (clone $query)->count(),
            'allTimeViews' => $this->range(clone $base, 'p.viewed_at', 'all_time', $now)->count(),
            'todayViews' => (clone $today)->count(),
            'uniqueIps' => (clone $query)->distinct()->count('p.ip_hash'),
            'allTimeUniqueIps' => (clone $visitors)->count(),
            'todayUniqueIps' => (clone $today)->distinct()->count('p.ip_hash'),
            'newIpsToday' => $todayVisitors->count(),
            'totalBlogViews' => DB::table('blog_views')->whereNotNull('ip_hash')->where('created_at', '<=', $now)->count(),
            'legacyPageViews' => DB::table('page_views')->where(function ($q) { $q->whereNull('ip_hash')->orWhereNull('ip_view_key'); })->count(),
            'legacyBlogViews' => DB::table('blog_views')->whereNull('ip_hash')->count(),
            'pages' => (clone $query)->select('p.path')->selectRaw('MAX(p.page_name) as name, COUNT(*) as views')->groupBy('p.path')->orderByDesc('views')->get(),
            'lastRecordedAt' => $this->range(clone $base, 'p.viewed_at', 'all_time', $now)->max('p.viewed_at'),
            'unlinkedViews' => (clone $query)->leftJoin('analytics_sessions as s', 'p.analytics_session_id', '=', 's.id')->whereNull('s.id')->count(),
            'consentRequired' => (bool) config('analytics.require_consent', true),
        ]));
    }

    public function pageAnalytics(Request $request)
    {
        $this->authorizeReport($request);
        $period = $this->period($request);
        $path = $request->validate(['path' => ['required', 'string', 'max:2048', 'regex:~^/[^?#]*$~D']])['path'];
        $now = now();
        $base = $this->pagesQuery()->where('p.path', $path);
        $name = (clone $base)->value('p.page_name');
        abort_if($name === null, 404);
        $query = $this->range(clone $base, 'p.viewed_at', $period, $now);
        return response()->json(array_merge($this->distributions($query), [
            'page' => ['name' => $name, 'path' => $path],
            'totalViews' => (clone $query)->count(),
            'todayViews' => $this->range(clone $base, 'p.viewed_at', 'today', $now)->count(),
            'trend' => $this->trend($base, $period, $now, false),
        ]))->header('Cache-Control', 'private, no-store');
    }

    private function distribution($query, string $column): array
    {
        return (clone $query)->select($column.' as name')->selectRaw('COUNT(*) as views')->groupBy($column)->get()
            ->map(fn ($r) => ['name' => trim((string)$r->name) ?: 'Unknown', 'views' => (int)$r->views])
            ->groupBy('name')->map(fn ($rows, $name) => ['name' => $name, 'views' => $rows->sum('views')])->sortByDesc('views')->values()->all();
    }

    private function distributions($query): array
    {
        $countries = (clone $query)->select('p.country_code', 'p.country_name')->selectRaw('COUNT(*) as views')->groupBy('p.country_code', 'p.country_name')->get()
            ->map(function ($r) { $code = strtoupper(trim((string)$r->country_code)); $code = preg_match('/^[A-Z]{2}$/D', $code) ? $code : 'Unknown'; return ['code' => $code, 'name' => $code === 'Unknown' ? 'Unknown' : (trim((string)$r->country_name) ?: $code), 'views' => (int)$r->views]; })
            ->groupBy('code')->map(fn ($rows, $code) => ['code' => $code, 'name' => $rows->first()['name'], 'views' => $rows->sum('views')])->sortByDesc('views')->values();
        $platforms = (clone $query)->select('p.utm_source', 'p.referrer_domain', 'p.traffic_source')->selectRaw('COUNT(*) as views')->groupBy('p.utm_source', 'p.referrer_domain', 'p.traffic_source')->get()
            ->map(fn ($r) => ['name' => $this->platform($r), 'views' => (int)$r->views])->groupBy('name')->map(fn ($rows, $name) => ['name' => $name, 'views' => $rows->sum('views')])->sortByDesc('views')->values();
        return ['countries' => $countries, 'totalCountries' => $countries->where('code', '!=', 'Unknown')->count(), 'browsers' => $this->distribution($query, 'p.browser'), 'devices' => $this->distribution($query, 'p.device_type'), 'operatingSystems' => $this->distribution($query, 'p.os'), 'platforms' => $platforms];
    }

    private function platform($row): string
    {
        $aliases = ['google'=>'Google','facebook'=>'Facebook','fb'=>'Facebook','instagram'=>'Instagram','ig'=>'Instagram','whatsapp'=>'WhatsApp','linkedin'=>'LinkedIn','youtube'=>'YouTube','twitter'=>'X','x'=>'X','bing'=>'Bing','pinterest'=>'Pinterest','telegram'=>'Telegram','reddit'=>'Reddit','tiktok'=>'TikTok'];
        $utm = strtolower(trim((string)$row->utm_source));
        if ($utm !== '') return $aliases[$utm] ?? 'Campaign: '.$utm;
        $host = strtolower(trim((string)$row->referrer_domain));
        $domains = ['google.com'=>'Google','google.co.in'=>'Google','facebook.com'=>'Facebook','fb.com'=>'Facebook','instagram.com'=>'Instagram','whatsapp.com'=>'WhatsApp','wa.me'=>'WhatsApp','linkedin.com'=>'LinkedIn','lnkd.in'=>'LinkedIn','youtube.com'=>'YouTube','youtu.be'=>'YouTube','x.com'=>'X','twitter.com'=>'X','t.co'=>'X','bing.com'=>'Bing','pinterest.com'=>'Pinterest','t.me'=>'Telegram','reddit.com'=>'Reddit','tiktok.com'=>'TikTok'];
        foreach ($domains as $domain => $name) if ($host === $domain || str_ends_with($host, '.'.$domain)) return $name;
        return $host !== '' ? $host : (trim((string)$row->traffic_source) ?: 'Unknown');
    }

    private function trend($base, string $period, $now, bool $withVisitors): array
    {
        $start = $this->start($period === 'all_time' ? '30d' : $period, $now);
        $daily = (clone $base)->whereBetween('p.viewed_at', [$start, $now])->selectRaw('DATE(p.viewed_at) as day, COUNT(*) as views')->groupByRaw('DATE(p.viewed_at)')->pluck('views', 'day');
        $new = $withVisitors ? $this->visitorsQuery()->whereBetween('s.started_at', [$start, $now])->selectRaw('DATE(s.started_at) as day, COUNT(*) as views')->groupByRaw('DATE(s.started_at)')->pluck('views', 'day') : collect();
        $result = [];
        for ($day = $start->copy(); $day->lte($now); $day->addDay()) {
            $date = $day->toDateString();
            $row = ['date' => $date, 'views' => (int)($daily[$date] ?? 0)];
            if ($withVisitors) $row['newIps'] = (int)($new[$date] ?? 0);
            $result[] = $row;
        }
        return $result;
    }
}
