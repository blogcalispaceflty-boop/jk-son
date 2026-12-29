<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class AnalyticsSession extends Model
{
    protected $fillable = [
        'session_id',
        'visitor_identity',
        'ip_hash',

        'country_code',
        'country_name',
        'region',
        'city',

        'browser',
        'browser_version',
        'device_type',
        'os',

        'traffic_source',
        'referrer_domain',
        'utm_source',

        'entry_path',
        'last_path',

        'views_count',
        'started_at',
        'last_activity_at',
        'duration_seconds',
    ];

    protected $hidden = [
        'visitor_identity',
        'ip_hash',
    ];

    protected $casts = [
        'views_count' => 'integer',
        'duration_seconds' => 'integer',
        'started_at' => 'datetime',
        'last_activity_at' => 'datetime',
    ];

    public function pageViews(): HasMany
    {
        return $this->hasMany(
            PageView::class,
            'analytics_session_id'
        );
    }

    public function scopeIpTracked($query)
    {
        return $query->whereNotNull(
            'visitor_identity'
        );
    }
}