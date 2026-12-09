import { defineConfig } from 'vite'
import tailwindcss from "@tailwindcss/vite"

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8000', // local backend (Backend/.env PORT)
        changeOrigin: true,
        secure: false,
      },
      '/uploads': {
        target: 'https://api.shriambikaniketantrust.org',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
