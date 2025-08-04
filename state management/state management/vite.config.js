import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(),react()],

  server: {
    open: '/index.html',
    // Use your actual path if not index.html
    // For Chrome:
    // Windows:
    browser: 'chrome',
  }
})
