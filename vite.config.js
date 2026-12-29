
import tailwindcss from '@tailwindcss/vite';

import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
    
    server: {
        host: '0.0.0.0',
        port: 5173,
        strictPort: true,

        origin: 'http://192.168.41.34:5173',

        cors: {
            origin: [
                'http://192.168.41.34:8000',
                'http://localhost:8000',
                'http://127.0.0.1:8000',
            ],
        },

        hmr: {
            host: '192.168.41.34',
            protocol: 'ws',
            port: 5173,
        },
    },

    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.jsx'],
            ssr: 'resources/js/ssr.jsx',
            refresh: true,
        }),
        react(),
        tailwindcss(),
    ],
    resolve: {
        alias: {
            '@': path.resolve(import.meta.dirname, 'resources/js'),
        },
    },
});
