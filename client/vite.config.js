import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/login': 'http://localhost:3000',
      '/posts': 'http://localhost:3000',
      '/signup': 'http://localhost:3000',
      '/auth/user' : 'http://localhost:3000'
    }
  }
})
