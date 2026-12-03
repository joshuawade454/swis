import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    // Bind mounts on some hosts don't emit change events; opt in to polling.
    watch: { usePolling: process.env.CHOKIDAR_USEPOLLING === '1' },
    proxy: {
      '/api': {
        target: process.env.API_PROXY_TARGET || 'http://localhost:8000',
        changeOrigin: false,
      },
    },
  },
});
