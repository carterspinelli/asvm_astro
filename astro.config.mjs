import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';

export default defineConfig({
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false,
    })
  ],
  server: {
    port: 4321,
    host: '0.0.0.0'
  },
  vite: {
    server: {
      host: '0.0.0.0',
      port: 4321,
      allowedHosts: [
        'all',
      ]
    }
  },
  strictPort: false,
  hmr: {
    port: 24601,
    host: '0.0.0.0'
  },
  css: {
    postcss: {
      plugins: [],
    },
  },
});