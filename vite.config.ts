import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Served from https://matthew1219mt.github.io/Portfolio/
  base: '/Portfolio/',
  server: {
    port: 3000,
    open: true,
  },
  build: {
    // Keep CRA's output folder so `gh-pages -d build` still works
    outDir: 'build',
  },
});
