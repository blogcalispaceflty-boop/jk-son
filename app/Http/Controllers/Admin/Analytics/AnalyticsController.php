<?php

namespace App\Http\Controllers\Admin\Analytics;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;

class AnalyticsController extends Controller
{
    public function overview(Request $request)
    {
        return $this->report($request, 'overview');
    }
    public function pages(Request $request)
    {
        return $this->report($request, 'pages');
    }
    public function visitors(Request $request)
    {
        return $this->report($request, 'visitors');
    }
    public function sources(Request $request)
    {
        return $this->report($request, 'sources');
    }
    public function page(Request $request)
    {
        return response()->json($this->data($request, true));
    }

    private function report(Request $request, string $module)
    {
        return Inertia::render('Admin/Analytics/Index', [...$this->data($request), 'module' => $module]);
    }

    private function data(Request $request, bool $single = false): array
    {
        $filters = $request->validate([
            'period' => 'nullable|in:today,yesterday,7d,30d,90d,this_month,last_month,this_year,all_time,custom',
            'from' => 'required_if:period,custom|nullable|date_format:Y-m-d',
            'to' => 'required_if:period,custom|nullable|date_format:Y-m-d|after_or_equal:from',
            'device' => 'nullable|string|max:100',
            'browser' => 'nullable|string|max:100',
            'country' => 'nullable|string|max:100',
            'path' => ($single ? 'required' : 'nullable') . '|string|max:2048',
        ]);
        $period = $filters['period'] ?? '30d';
        $now = now();
        [$from, $to] = match ($period) {
            'today' => [$now->copy()->startOfDay(), $now],
            'yesterday' => [$now->copy()->subDay()->startOfDay(), $now->copy()->subDay()->endOfDay()],
            '7d' => [$now->copy()->subDays(6)->startOfDay(), $now],
            '90d' => [$now->copy()->subDays(89)->startOfDay(), $now],
            'this_month' => [$now->copy()->startOfMonth(), $now],
            'last_month' => [$now->copy()->subMonthNoOverflow()->startOfMonth(), $now->copy()->subMonthNoOverflow()->endOfMonth()],
            'this_year' => [$now->copy()->startOfYear(), $now],
            'all_time' => [null, $now],
            'custom' => [\Carbon\Carbon::parse($filters['from'])->startOfDay(), \Carbon\Carbon::parse($filters['to'])->endOfDay()],
            default => [$now->copy()->subDays(29)->startOfDay(), $now],
        };
        $columns = Schema::getColumnListing('analytics_sessions');
        $pick = fn(array $names) => collect($names)->first(fn($name) => in_array($name, $columns, true));
        $fields = ['browsers' => $pick(['browser']), 'devices' => $pick(['device', 'device_type']), 'operatingSystems' => $pick(['operating_system', 'os', 'platform']), 'countries' => $pick(['country_name', 'country', 'country_code']), 'platforms' => $pick(['traffic_source', 'source', 'referrer', 'referer'])];
        $base = DB::table('page_views as p')->leftJoin('analytics_sessions as s', 'p.analytics_session_id', '=', 's.id');
        if ($single) $base->where('p.path', $filters['path']);
        foreach (['device' => 'devices', 'browser' => 'browsers', 'country' => 'countries'] as $key => $field) {
            if (!empty($filters[$key]) && $fields[$field]) $base->where('s.' . $fields[$field], $filters[$key]);
        }
        $q = (clone $base)->where('p.viewed_at', '<=', $to);
        if ($from) $q->where('p.viewed_at', '>=', $from);
        $total = (clone $q)->count();
        $result = ['period' => $period, 'filters' => $filters, 'totalViews' => $total, 'allTimeViews' => (clone $base)->count(), 'todayViews' => (clone $base)->whereBetween('p.viewed_at', [$now->copy()->startOfDay(), $now])->count(), 'totalSessions' => (clone $q)->distinct()->count('s.id')];
        $visitor = $pick([
            'visitor_identity',
            'visitor_id',
            'visitor_hash',
        ]);
        $result['uniqueVisitors'] = $visitor ? (clone $q)->distinct()->count('s.' . $visitor) : null;
        foreach ($fields as $key => $field) {
            if (!$field) {
                $result[$key] = [];
                continue;
            }

            $column = DB::connection()
                ->getQueryGrammar()
                ->wrap("s.{$field}");

            $distribution = (clone $q)
                ->select([])
                ->selectRaw(
                    "COALESCE(NULLIF(TRIM({$column}), ''), 'Unknown') AS name"
                );

            $result[$key] = DB::query()
                ->fromSub($distribution, 'distribution')
                ->select('distribution.name')
                ->selectRaw('COUNT(*) AS views')
                ->groupBy('distribution.name')
                ->orderByDesc('views')
                ->get();
        }
        $result['totalCountries'] = collect($result['countries'])
            ->where('name', '!=', 'Unknown')
            ->count();

        $result['pages'] = (clone $q)
            ->select('p.path')
            ->selectRaw('MAX(p.page_name) AS name')
            ->selectRaw('COUNT(*) AS views')
            ->groupBy('p.path')
            ->orderByDesc('views')
            ->get();

        $dailyViews = (clone $q)
            ->when(
                !$from,
                fn($builder) => $builder->where(
                    'p.viewed_at',
                    '>=',
                    $now->copy()->subDays(29)->startOfDay()
                )
            )
            ->select([])
            ->selectRaw('DATE(p.viewed_at) AS view_date');

        $result['trend'] = DB::query()
            ->fromSub($dailyViews, 'daily_views')
            ->selectRaw('daily_views.view_date AS date')
            ->selectRaw('COUNT(*) AS views')
            ->groupBy('daily_views.view_date')
            ->orderBy('daily_views.view_date')
            ->get();

        $result['lastRecordedAt'] = (clone $base)
            ->max('p.viewed_at');

        return $result;
    }
}
