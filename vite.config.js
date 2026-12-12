import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base: './'` keeps the production build relocatable (works from any sub-path or static host).
export default defineConfig({
  base: './',
  plugins: [react()],
});
