
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'

export default defineConfig({
  plugins: [
    react(),

    ViteImageOptimizer({
      logStats: true,

      jpeg: {
        quality: 82,
        progressive: true,
        mozjpeg: true,
      },

      jpg: {
        quality: 82,
        progressive: true,
        mozjpeg: true,
      },

      png: {
        quality: 85,
        compressionLevel: 8,
      },

      webp: {
        quality: 82,
      },

      avif: {
        quality: 65,
        effort: 5,
      },

      cache: true,
      cacheLocation: './node_modules/.cache/image-optimizer',
    }),
  ],
})
