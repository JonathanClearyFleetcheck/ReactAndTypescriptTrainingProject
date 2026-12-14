import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    server: {
        port: 5173,
        open: true,
        // Forward API calls to the Express server (npm run serve), so the app can fetch '/api/...' without CORS errors.
        proxy: {
            '/api': 'http://localhost:3000',
        },
    },
    build: {
        target: ['chrome148', 'firefox150', 'safari26.3', 'edge149'],
        sourcemap: true,
    },
});
