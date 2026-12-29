<?php

namespace App\Console\Commands;

use App\Models\AnalyticsEvent;
use App\Models\AnalyticsSession;
use App\Models\PageView;
use Illuminate\Console\Command;

class CleanupOldAnalytics extends Command
{
    protected $signature = 'analytics:cleanup {--days=365 : Retain raw analytics events for this many days}';

    protected $description = 'Prune raw analytics records older than the configured retention period';

    public function handle(): int
    {
        $days = max(30, (int) $this->option('days'));
        $cutoff = now()->subDays($days);

        $pvCount = PageView::query()->where('viewed_at', '<', $cutoff)->delete();
        $evCount = AnalyticsEvent::query()->where('created_at', '<', $cutoff)->delete();
        $sessCount = AnalyticsSession::query()->where('last_activity_at', '<', $cutoff)->delete();

        $this->info("Cleaned up {$pvCount} page views, {$evCount} events, {$sessCount} sessions older than {$days} days.");

        return self::SUCCESS;
    }
}
