<?php

namespace App\Services;

use App\Models\Blog;
use App\Models\BlogView;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Throwable;

class BlogViewService
{
    public function track(Request $request, Blog $blog): bool
    {
        try {
            $tracker = app(IpTrackingService::class);
            if (!$tracker->shouldTrack($request) || strtolower((string)$blog->status) !== 'published') return false;
            $hash = $tracker->getIpHash($request);
            if (!$hash) return false;
            $counted = DB::transaction(function () use ($blog, $hash) {
                $locked = Blog::whereKey($blog->id)->lockForUpdate()->firstOrFail();
                if (
                    !Blog::visible()
                        ->whereKey($blog->id)
                        ->exists()
                ) {
                    return false;
                }
                if (BlogView::where('blog_id', $blog->id)->where('ip_hash', $hash)->exists()) return false;
                BlogView::create(['blog_id' => $blog->id, 'user_id' => null, 'ip_hash' => $hash]);
                $locked->increment('views');
                return true;
            }, 3);
            return $counted;
        } catch (Throwable $e) {
            Log::error('Blog analytics tracking failed', ['blog_id' => $blog->id, 'type' => get_class($e)]);
            return false;
        }
    }
}
