import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Względne ścieżki do zasobów: build działa pod dowolnym adresem,
  // także na GitHub Pages pod https://jynq.github.io/saper/.
  base: './',
  plugins: [react()],
})
