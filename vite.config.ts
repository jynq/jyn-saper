import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative asset paths work both under /jyn-saper/ and on a custom domain.
  base: './',
  plugins: [react()],
})
