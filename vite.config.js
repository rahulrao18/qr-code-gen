import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './', // relative asset paths, so it works under /qr-code-gen/ on GitHub Pages
  plugins: [react()],
})
