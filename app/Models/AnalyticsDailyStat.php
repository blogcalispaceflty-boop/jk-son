<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AnalyticsDailyStat extends Model
{
    protected $fillable = [
        'stat_date',
        'path',
        'views',
        'unique_sessions',
        'conversions',
        'avg_engagement_seconds',
    ];

    protected function casts(): array
    {
        return [
            'stat_date' => 'date',
            'views' => 'integer',
            'unique_sessions' => 'integer',
            'conversions' => 'integer',
            'avg_engagement_seconds' => 'integer',
        ];
    }
}
