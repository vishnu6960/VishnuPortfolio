import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// VITE_BASE is set to "/VishnuPortfolio/" by the GitHub Pages workflow; locally it is "/".
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  server: {
    port: 5173,
    proxy: { '/api': 'http://localhost:5000' },
    // Allow importing the shared content file from ../server/data
    fs: { allow: ['..'] }
  }
});
