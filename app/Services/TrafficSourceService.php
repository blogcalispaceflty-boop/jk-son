<?php

namespace App\Services;

class TrafficSourceService
{
    /**
     * @param  array<string, mixed>  $query
     * @return array{traffic_source: string, referrer_domain: ?string, utm_source: ?string, utm_medium: ?string, utm_campaign: ?string}
     */
    public function classify(?string $referrer, array $query = [], ?string $appHost = null): array
    {
        $utmSource = isset($query['utm_source']) ? substr((string) $query['utm_source'], 0, 100) : null;
        $utmMedium = isset($query['utm_medium']) ? substr((string) $query['utm_medium'], 0, 100) : null;
        $utmCampaign = isset($query['utm_campaign']) ? substr((string) $query['utm_campaign'], 0, 120) : null;

        $domain = $this->extractDomain($referrer);

        if ($domain === null || ($appHost && strcasecmp($domain, $appHost) === 0)) {
            return [
                'traffic_source' => $utmSource ? $this->classifyFromString($utmSource) : 'Direct',
                'referrer_domain' => null,
                'utm_source' => $utmSource,
                'utm_medium' => $utmMedium,
                'utm_campaign' => $utmCampaign,
            ];
        }

        return [
            'traffic_source' => $this->classifyFromString($domain),
            'referrer_domain' => substr($domain, 0, 120),
            'utm_source' => $utmSource,
            'utm_medium' => $utmMedium,
            'utm_campaign' => $utmCampaign,
        ];
    }

    private function extractDomain(?string $url): ?string
    {
        if (! $url) {
            return null;
        }

        $host = parse_url($url, PHP_URL_HOST);

        return is_string($host) && $host !== '' ? strtolower(preg_replace('/^www\./', '', $host)) : null;
    }

    private function classifyFromString(string $value): string
    {
        $v = strtolower($value);

        return match (true) {
            str_contains($v, 'google.') || $v === 'google' => 'Google Search',
            str_contains($v, 'bing.') || str_contains($v, 'yahoo.') || str_contains($v, 'duckduckgo.') => 'Other Search',
            str_contains($v, 'facebook.') || str_contains($v, 'fb.') || $v === 'facebook' => 'Facebook',
            str_contains($v, 'instagram.') || $v === 'instagram' => 'Instagram',
            str_contains($v, 'youtube.') || str_contains($v, 'youtu.be') || $v === 'youtube' => 'YouTube',
            str_contains($v, 'twitter.') || $v === 'x.com' || $v === 'x' => 'X',
            str_contains($v, 'linkedin.') || $v === 'linkedin' => 'LinkedIn',
            default => 'Referral',
        };
    }
}
