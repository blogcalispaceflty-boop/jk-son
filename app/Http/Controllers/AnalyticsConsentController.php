<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AnalyticsConsentController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'allow' => ['required', 'boolean'],
        ]);

        $allow = (bool) $validated['allow'];

        if (!$allow) {
            $request->session()->forget('analytics_id');
        }

        return response()->json([
            'success' => true,
            'allowed' => $allow,
        ])->cookie(
            'analytics_consent',
            $allow ? 'yes' : 'no',
            60 * 24 * 365,
            '/',
            null,
            $request->isSecure(),
            true,
            false,
            'lax'
        );
    }
}