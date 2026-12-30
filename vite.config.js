import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: { host: true },
  // Matches the GitHub Pages project URL: https://jorgeran.github.io/Tammy-A-o-Nuevo/
  base: '/Tammy-A-o-Nuevo/',
})
