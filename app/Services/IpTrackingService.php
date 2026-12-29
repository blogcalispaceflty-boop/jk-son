<?php
namespace App\Services;

use Illuminate\Http\Request;
use RuntimeException;

class IpTrackingService
{
    public function getIpHash(Request $request): ?string
    {
        $ip = $request->ip();
        if (!$ip || !filter_var($ip, FILTER_VALIDATE_IP)) return null;
        $packed = inet_pton($ip);
        if ($packed === false) return null;
        if (strlen($packed) === 16 && substr($packed, 0, 12) === str_repeat("\0", 10)."\xff\xff") $packed = substr($packed, 12);
        $key = config('analytics.ip_hash_key');
        if (!is_string($key) || $key === '') throw new RuntimeException('Missing analytics IP hash key.');
        return hash_hmac('sha256', 'analytics-ip:'.bin2hex($packed), $key);
    }

    public function getPageKey(string $ipHash, string $path): string
    {
        return hash('sha256', $ipHash.'|'.$path);
    }

    public function shouldTrack(Request $request): bool
    {
        if (!$request->isMethod('GET') || !$request->is(...config('analytics.public_paths', []))) return false;
        if ($request->routeIs('admin.*', 'marketing.*', 'api.*')) return false;
        foreach (['X-Inertia-Partial-Component', 'X-Inertia-Partial-Data', 'X-Inertia-Prefetch'] as $header) {
            if ($request->hasHeader($header)) return false;
        }
        $purpose = strtolower($request->header('Purpose', '').' '.$request->header('Sec-Purpose', ''));
        if (str_contains($purpose, 'prefetch') || str_contains($purpose, 'prerender')) return false;
        if ($request->cookie('analytics_consent') === 'no') return false;
        if (config('analytics.require_consent', true) && $request->cookie('analytics_consent') !== 'yes') return false;
        return empty(app(UserAgentParserService::class)->parse($request->userAgent())['is_bot']);
    }
}
