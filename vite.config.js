import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// React + Vite: static files go to dist/ for Cloudflare Pages.
export default defineConfig({
  plugins: [react()],
  base: '/',
});
