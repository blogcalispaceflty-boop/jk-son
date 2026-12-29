<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    @php($seo = $page['props']['seo'] ?? null)
    <x-inertia::head>
        <title data-inertia="">{{ $seo['title'] ?? 'JK Sons' }}</title>
        @foreach ($seo['meta'] ?? ['robots' => 'noindex, follow'] as $key => $content)
            @if (str_starts_with($key, 'og:'))
                <meta data-inertia="{{ $key }}" property="{{ $key }}" content="{{ $content }}">
            @else
                <meta data-inertia="{{ $key }}" name="{{ $key }}" content="{{ $content }}">
            @endif
        @endforeach
        @if ($seo)
            <link data-inertia="canonical" rel="canonical" href="{{ $seo['canonical'] }}">
            @if ($seo['schema'])
                <script data-inertia="schema" type="application/ld+json">{!! json_encode($seo['schema'], JSON_HEX_TAG | JSON_INVALID_UTF8_SUBSTITUTE) !!}</script>
            @endif
        @endif
    </x-inertia::head>

    @if (($page['component'] ?? null) === 'Home')
        <link rel="preload" as="image" fetchpriority="high" imagesizes="(min-width: 1024px) 57vw, 100vw"
            imagesrcset="{{ Vite::asset('resources/image/d10-768.webp') }} 768w, {{ Vite::asset('resources/image/d10-1280.webp') }} 1280w, {{ Vite::asset('resources/image/d10.webp') }} 2048w">
        <link rel="preload" as="font" type="font/woff2" crossorigin
            href="{{ Vite::asset('resources/css/fonts/cormorant-garamond-normal-latin.woff2') }}">
        <link rel="preload" as="font" type="font/woff2" crossorigin
            href="{{ Vite::asset('resources/css/fonts/cormorant-garamond-italic-latin.woff2') }}">
        <link rel="preload" as="font" type="font/woff2" crossorigin
            href="{{ Vite::asset('resources/css/fonts/manrope-normal-latin.woff2') }}">
        <link rel="modulepreload" href="{{ Vite::asset('resources/js/Pages/Home.jsx') }}">
    @endif

    <script>
        (function() {
            try {
                var path = window.location.pathname.replace(/\/+$/, '') || '/';
                var isDashboard = path.startsWith('/admin') || path.startsWith('/marketing');
                var saved = localStorage.getItem('jksons-dashboard-theme');
                if (isDashboard && saved === 'dark') {
                    document.documentElement.classList.add('dark');
                    document.documentElement.style.colorScheme = 'dark';
                } else {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.style.colorScheme = 'light';
                }
            } catch (e) {}
        })();
    </script>

    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
</head>

<body
    class="font-body antialiased bg-background text-text selection:bg-primary selection:text-heading min-h-screen overflow-x-hidden dark:bg-[#14120E] dark:text-[#FCFBF8]">

    @inertia
</body>

</html>
