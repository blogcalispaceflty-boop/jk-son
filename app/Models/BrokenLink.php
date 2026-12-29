<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BrokenLink extends Model
{
    protected $fillable = [
        'source_url',
        'target_url',
        'http_status',
        'last_checked_at',
        'is_resolved',
    ];

    protected function casts(): array
    {
        return [
            'http_status' => 'integer',
            'last_checked_at' => 'datetime',
            'is_resolved' => 'boolean',
        ];
    }
}
