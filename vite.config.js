import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import manifestJson from './public/manifest.json'

export default defineConfig({
  build: { chunkSizeWarningLimit: 750 },
  test: {
    globals: true, environment: 'node',
    include: ['src/**/*.test.js', 'src/**/*.test.jsx'],
    coverage: { provider: 'v8', include: ['src/constants/enums.js', 'src/utils/storage.js', 'src/utils/math.js'] },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      devOptions: { enabled: true },
      includeAssets: ['icon-192.png', 'icon-512.png', 'apple-touch-icon.png'],
      manifest: manifestJson,
      workbox: {
        /* Ryciny (webp) i pisma (woff2) pobierają się od razu, żeby działały bez internetu */
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2,json,webp}'],
        globIgnores: ['screenshots/**']
      }
    })
  ]
})
