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
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2,json}'],
        runtimeCaching: [
          /* Ryciny pobierają się przy pierwszym otwarciu, potem działają bez internetu */
          { urlPattern: ({ url, sameOrigin }) => sameOrigin && url.pathname.endsWith('.webp'), handler: 'CacheFirst', options: { cacheName: 'ryciny', expiration: { maxEntries: 400, maxAgeSeconds: 60*60*24*365 } } },
          { urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i, handler: 'CacheFirst', options: { cacheName: 'google-fonts-cache', expiration: { maxEntries: 10, maxAgeSeconds: 60*60*24*365 } } },
          { urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i, handler: 'CacheFirst', options: { cacheName: 'gstatic-fonts-cache', expiration: { maxEntries: 60, maxAgeSeconds: 60*60*24*365 } } }
        ]
      }
    })
  ]
})
