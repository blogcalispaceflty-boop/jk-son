<?php

namespace App\Services;

use App\Models\SiteSetting;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Schema;

class WcmsSettingsService
{
    public const CACHE_SOCIAL = 'wcms.social';

    /**
     * @return array<string, array{url: string, visible: bool}>
     */
    public function defaultSocial(): array
    {
        return [
            'instagram' => [
                'url' => 'https://www.instagram.com/j_ksons/',
                'visible' => true,
            ],
            'youtube' => [
                'url' => 'https://www.youtube.com/@jksons-q4x',
                'visible' => true,
            ],
            'facebook' => [
                'url' => 'https://www.facebook.com/people/Riddhi-Ajmera/pfbid02oCSaXBKk8WbhqSAkbLmvn48VgyCnWRgfFj2hsDnWMytfSFAAsTRcUG3mGArBgWX9l/',
                'visible' => true,
            ],
            'x' => [
                'url' => 'https://x.com/jksonsdiamond',
                'visible' => true,
            ],
           
        ];
    }

    /**
     * @return array<string, array{url: string, visible: bool}>
     */
    public function getSocial(): array
    {
        if (! Schema::hasTable('site_settings')) {
            return $this->defaultSocial();
        }

        return Cache::rememberForever(self::CACHE_SOCIAL, function (): array {
            $stored = SiteSetting::query()
                ->where('group', 'social')
                ->pluck('value', 'key')
                ->all();

            $merged = $this->defaultSocial();
            foreach ($stored as $key => $val) {
                if (is_array($val)) {
                    $merged[$key] = [
                        'url' => (string) ($val['url'] ?? ''),
                        'visible' => (bool) ($val['visible'] ?? false),
                    ];
                }
            }

            return $merged;
        });
    }

    /**
     * @param  array<string, array{url?: ?string, visible?: bool}>  $links
     */
    public function saveSocial(array $links, ?int $userId = null): void
    {
        foreach ($links as $platform => $payload) {
            SiteSetting::query()->updateOrCreate(
                ['group' => 'social', 'key' => $platform],
                [
                    'value' => [
                        'url' => (string) ($payload['url'] ?? ''),
                        'visible' => (bool) ($payload['visible'] ?? false),
                    ],
                    'updated_by' => $userId,
                ]
            );
        }

        Cache::forget(self::CACHE_SOCIAL);
    }
}
