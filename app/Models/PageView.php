<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PageView extends Model
{
    protected $fillable = [
        'analytics_session_id',
        'session_id',

        'ip_hash',
        'ip_view_key',

        'page_name',
        'route_name',
        'path',
        'url',

        'browser',
        'browser_version',
        'device_type',
        'os',

        'country_code',
        'country_name',

        'traffic_source',
        'referrer_domain',
        'utm_source',

        'engagement_seconds',
        'viewed_at',
    ];

    protected $hidden = [
        'ip_hash',
        'ip_view_key',
    ];

    protected $casts = [
        'engagement_seconds' => 'integer',
        'viewed_at' => 'datetime',
    ];

    public function analyticsSession(): BelongsTo
    {
        return $this->belongsTo(
            AnalyticsSession::class,
            'analytics_session_id'
        );
    }

    public function scopeIpTracked($query)
    {
        return $query
            ->whereNotNull('ip_hash')
            ->whereNotNull('ip_view_key');
    }

    public function scopeForPage(
        $query,
        string $path
    ) {
        return $query->where(
            'path',
            $path
        );
    }

    public function scopeBetweenDates(
        $query,
        $from,
        $to
    ) {
        return $query->whereBetween(
            'viewed_at',
            [$from, $to]
        );
    }
}