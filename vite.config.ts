import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the site from /goodbuild-paylink/
  base: '/goodbuild-paylink/',
  server: { host: true, allowedHosts: true },
  preview: { host: true, allowedHosts: true },
})
