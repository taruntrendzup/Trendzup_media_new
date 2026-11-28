import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes('node_modules')) {
            if (/[\\/]node_modules[\\/](react|react-dom|scheduler|use-sync-external-store)[\\/]/.test(id)) {
              return 'vendor-react'
            }
            if (/[\\/]node_modules[\\/](motion|framer-motion|@emotion|tslib)[\\/]/.test(id)) {
              return 'vendor-motion'
            }
            if (/[\\/]node_modules[\\/]gsap[\\/]/.test(id)) {
              return 'vendor-gsap'
            }
            if (/[\\/]node_modules[\\/]lenis[\\/]/.test(id)) {
              return 'vendor-lenis'
            }
            if (/[\\/]node_modules[\\/]react-icons[\\/]/.test(id)) {
              return 'vendor-icons'
            }
            return 'vendor'
          }
        },
      },
    },
  },
})
