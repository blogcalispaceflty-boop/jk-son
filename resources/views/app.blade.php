<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title inertia>JK Sons | Natural Polished Diamonds & Legacy Merchant</title>

    <!-- Google Fonts: Cormorant Garamond & Manrope -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600;1,700&family=Manrope:wght@300;400;500;600;700&family=Great+Vibes&display=swap"
        rel="stylesheet">
        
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
    @inertiaHead
</head>

<body
    class="font-body antialiased bg-background text-text selection:bg-primary selection:text-heading min-h-screen overflow-x-hidden dark:bg-[#14120E] dark:text-[#FCFBF8]">

    @inertia
</body>

</html>
