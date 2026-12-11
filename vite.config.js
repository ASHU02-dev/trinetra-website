import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const websiteRoot = resolve('trinetra-website-main/trinetra-website-main');

export default defineConfig({
  plugins: [react()],
  publicDir: resolve(websiteRoot, 'deploy-public'),
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
});
