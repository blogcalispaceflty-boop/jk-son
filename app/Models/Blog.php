<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Blog extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'excerpt',
        'content',
        'category',
        'author',
        'user_id',
        'status',
        'featured_image',
        'published_at',
        'seo_title',
        'seo_description',
        'seo_keywords',
    ];

    protected $casts = [
        'published_at' => 'datetime',
    ];

    public function getStatusAttribute($value)
    {
        if (
            $value === 'scheduled'
            && $this->published_at
            && $this->published_at <= now()
        ) {
            return 'published';
        }

        return $value;
    }

    public function scopeVisible($query)
    {
        return $query->where(function ($q) {
            $q->where('status', 'published')
                ->orWhere(function ($q) {
                    $q->where('status', 'scheduled')
                        ->where('published_at', '<=', now());
                });
        });
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function likes(): HasMany
    {
        return $this->hasMany(BlogLike::class);
    }

    public function comments(): HasMany
    {
        return $this->hasMany(BlogComment::class);
    }

    public function approvedComments(): HasMany
    {
        return $this->hasMany(BlogComment::class)
            ->where('status', 'approved')
            ->latest();
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function viewRecords()
    {
        return $this->hasMany(
            BlogView::class,
            'blog_id'
        );
    }

    public function ipViewRecords()
    {
        return $this->hasMany(
            BlogView::class,
            'blog_id'
        )->whereNotNull('ip_hash');
    }
}
