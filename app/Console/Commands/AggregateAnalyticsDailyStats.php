<?php

namespace App\Console\Commands;

use App\Models\AnalyticsDailyStat;
use App\Models\AnalyticsEvent;
use App\Models\PageView;
use Carbon\Carbon;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class AggregateAnalyticsDailyStats extends Command
{
    protected $signature = 'analytics:aggregate {--date= : Date in Y-m-d format (defaults to yesterday)}';

    protected $description = 'Aggregate daily page views and conversions into analytics_daily_stats';

    public function handle(): int
    {
        $date = $this->option('date')
            ? Carbon::parse((string) $this->option('date'))->toDateString()
            : now()->subDay()->toDateString();

        $views = PageView::query()
            ->whereDate('viewed_at', $date)
            ->select(
                'path',
                DB::raw('COUNT(*) as views'),
                DB::raw('COUNT(DISTINCT session_id) as unique_sessions'),
                DB::raw('AVG(engagement_seconds) as avg_engagement')
            )
            ->groupBy('path')
            ->get();

        $conversions = AnalyticsEvent::query()
            ->where('event_type', 'conversion')
            ->whereDate('created_at', $date)
            ->select('path', DB::raw('COUNT(*) as total'))
            ->groupBy('path')
            ->pluck('total', 'path');

        foreach ($views as $row) {
            AnalyticsDailyStat::query()->updateOrCreate(
                ['stat_date' => $date, 'path' => $row->path],
                [
                    'views' => (int) $row->views,
                    'unique_sessions' => (int) $row->unique_sessions,
                    'conversions' => (int) ($conversions->get($row->path) ?? 0),
                    'avg_engagement_seconds' => (int) round((float) $row->avg_engagement),
                ]
            );
        }

        $this->info("Aggregated {$views->count()} path(s) for {$date}.");

        return self::SUCCESS;
    }
}
