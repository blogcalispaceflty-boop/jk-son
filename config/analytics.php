<?php

return [
    'require_consent' => env(
        'ANALYTICS_REQUIRE_CONSENT',
        false
    ),

    'ip_hash_key' => env(
        'ANALYTICS_IP_HASH_KEY'
    ),

    'public_paths' => [
        '/',
        'our-brand-story',
        'about',
        'Services',
        'services',
        'products',
        'contact',
        'blogs',
        'blogs/*',
    ],
];