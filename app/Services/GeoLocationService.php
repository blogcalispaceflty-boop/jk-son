<?php

namespace App\Services;

use GeoIp2\Database\Reader;
use Illuminate\Http\Request;

class GeoLocationService
{
    public function resolve(Request $request): array
    {
        $unknown = [
            'country_code' => 'Unknown',
            'country_name' => 'Unknown',
            'region' => null,
            'city' => null,
        ];

        $ip = $request->ip();

        if (
            !$ip ||
            !filter_var(
                $ip,
                FILTER_VALIDATE_IP,
                FILTER_FLAG_NO_PRIV_RANGE |
                FILTER_FLAG_NO_RES_RANGE
            )
        ) {
            return $unknown;
        }

        $database = storage_path(
            'app/geoip/GeoLite2-Country.mmdb'
        );

        if (!is_readable($database)) {
            return $unknown;
        }

        try {
            $reader = new Reader($database);

            try {
                $record = $reader->country($ip);

                return [
                    'country_code' =>
                        $record->country->isoCode ?: 'Unknown',

                    'country_name' =>
                        $record->country->name ?: 'Unknown',

                    'region' => null,
                    'city' => null,
                ];
            } finally {
                $reader->close();
            }
        } catch (\Throwable $exception) {
            return $unknown;
        }
    }
}