<?php
namespace App\Http\Middleware;

use App\Models\AnalyticsSession;
use App\Models\PageView;
use App\Services\GeoLocationService;
use App\Services\IpTrackingService;
use App\Services\UserAgentParserService;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;
use Throwable;

class TrackPageView
{
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);
        try {
            $tracker = app(IpTrackingService::class);
            if ($response->getStatusCode() !== 200 || !$tracker->shouldTrack($request)) return $response;
            if (!str_contains(strtolower((string)$response->headers->get('Content-Type')), 'text/html') && !$response->headers->has('X-Inertia')) return $response;
            $this->record($request, $tracker);
        } catch (Throwable $e) {
            Log::error('Website analytics tracking failed', ['type' => get_class($e)]);
        }
        return $response;
    }

    private function record(Request $request, IpTrackingService $tracker): void
    {
        $hash = $tracker->getIpHash($request);
        if (!$hash) return;
        $path = '/'.trim($request->path(), '/');
        $path = match ($path) { '/Services' => '/services', '/about' => '/our-brand-story', default => $path };
        $key = $tracker->getPageKey($hash, $path);
        if (PageView::where('ip_view_key', $key)->exists()) return;
        $ua = app(UserAgentParserService::class)->parse($request->userAgent());
        $location = app(GeoLocationService::class)->resolve($request);
        $domain = parse_url((string)$request->header('referer'), PHP_URL_HOST);
        $normalize = fn ($host) => preg_replace('/^www\./i', '', strtolower((string)$host));
        $domain = $domain ? $normalize($domain) : null;
        if ($domain === $normalize($request->getHost())) $domain = null;
        $utm = $request->query('utm_source');
        $utm = is_string($utm) && preg_match('/^[a-zA-Z0-9_. -]{1,120}$/D', $utm) ? strtolower(trim($utm)) : null;
        $meta = [
            'browser' => $ua['browser'] ?? 'Unknown', 'browser_version' => $ua['browser_version'] ?? null,
            'device_type' => $ua['device_type'] ?? 'Unknown', 'os' => $ua['os'] ?? 'Unknown',
            'country_code' => $location['country_code'] ?? 'Unknown', 'country_name' => $location['country_name'] ?? 'Unknown',
            'traffic_source' => $utm ? 'Campaign' : ($domain ? 'Referral' : 'Direct'),
            'referrer_domain' => $domain ? substr($domain, 0, 255) : null, 'utm_source' => $utm ?: null,
        ];
        $names = ['/' => 'Home', '/our-brand-story' => 'About Us', '/products' => 'Products', '/services' => 'Services', '/contact' => 'Contact', '/blogs' => 'Blogs', '/gallery' => 'Gallery', '/careers' => 'Careers'];
        $name = $names[$path] ?? Str::headline(str_replace('/', ' ', trim($path, '/')));
        DB::transaction(function () use ($hash, $key, $path, $name, $meta, $request) {
            $now = now();
            $visitor = AnalyticsSession::firstOrCreate(['visitor_identity' => $hash], array_merge($meta, [
                'session_id' => (string) Str::uuid(), 'ip_hash' => $hash, 'region' => null, 'city' => null,
                'entry_path' => $path, 'last_path' => $path, 'views_count' => 0,
                'started_at' => $now, 'last_activity_at' => $now, 'duration_seconds' => 0,
            ]));
            $visitor = AnalyticsSession::whereKey($visitor->id)->lockForUpdate()->firstOrFail();
            if (PageView::where('ip_view_key', $key)->lockForUpdate()->first()) return;
            PageView::create(array_merge($meta, [
                'analytics_session_id' => $visitor->id, 'session_id' => $visitor->session_id,
                'ip_hash' => $hash, 'ip_view_key' => $key, 'page_name' => $name,
                'route_name' => $request->route()?->getName() ?: 'public', 'path' => $path,
                'url' => $request->url(), 'engagement_seconds' => 0, 'viewed_at' => $now,
            ]));
            $visitor->increment('views_count', 1, ['last_path' => $path, 'last_activity_at' => $now]);
        }, 3);
    }
}
