import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// VITE_BASE: gunakan "/" untuk Netlify/domain sendiri, atau "/nama-repo/" untuk GitHub Pages.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  build: { target: 'es2020', chunkSizeWarningLimit: 700 },
});
