<?php

namespace App\Services;

class UserAgentParserService
{
    public function parse(?string $userAgent): array
    {
        $ua = $userAgent ?? '';

        $isBot = preg_match(
            '/bot|crawler|spider|slurp|headlesschrome|facebookexternalhit|preview|curl|wget/i',
            $ua
        ) === 1;

        $browser = 'Unknown';
        $browserVersion = null;

        $browsers = [
            'Edge' => '/(?:EdgA|EdgiOS|Edg|Edge)\/([\d.]+)/i',
            'Opera' => '/(?:OPR|Opera|OPT)\/([\d.]+)/i',
            'Samsung Internet' => '/SamsungBrowser\/([\d.]+)/i',
            'UC Browser' => '/UCBrowser\/([\d.]+)/i',
            'Facebook In-App' => '/FBAV\/([\d.]+)/i',
            'Instagram In-App' => '/Instagram\s+([\d.]+)/i',
            'Chrome' => '/(?:Chrome|CriOS)\/([\d.]+)/i',
            'Firefox' => '/(?:Firefox|FxiOS)\/([\d.]+)/i',
            'Safari' => '/Version\/([\d.]+).*Safari/i',
            'Internet Explorer' => '/(?:MSIE\s|rv:)([\d.]+)/i',
        ];

        foreach ($browsers as $name => $pattern) {
            if (preg_match($pattern, $ua, $matches)) {
                $browser = $name;
                $browserVersion = $matches[1] ?? null;

                break;
            }
        }

        $os = match (true) {
            preg_match('/Windows Phone/i', $ua) === 1 => 'Windows Phone',
            preg_match('/Android/i', $ua) === 1 => 'Android',
            preg_match('/iPhone|iPad|iPod/i', $ua) === 1 => 'iOS',
            preg_match('/CrOS/i', $ua) === 1 => 'Chrome OS',
            preg_match('/Windows/i', $ua) === 1 => 'Windows',
            preg_match('/Macintosh|Mac OS X/i', $ua) === 1 => 'macOS',
            preg_match('/Linux/i', $ua) === 1 => 'Linux',
            default => 'Unknown',
        };

        $device = match (true) {
            $isBot => 'Bot',

            preg_match('/iPad|Tablet|PlayBook|Kindle|Silk/i', $ua) === 1
                => 'Tablet',

            preg_match('/Android/i', $ua) === 1 &&
            preg_match('/Mobile/i', $ua) !== 1
                => 'Tablet',

            preg_match('/Mobile|iPhone|iPod|Android|Windows Phone/i', $ua) === 1
                => 'Mobile',

            preg_match('/Windows|Macintosh|Linux|CrOS/i', $ua) === 1
                => 'Desktop',

            default => 'Unknown',
        };

        return [
            'browser' => $browser,
            'browser_version' => $browserVersion,
            'device_type' => $device,
            'os' => $os,
            'is_bot' => $isBot,
        ];
    }
}