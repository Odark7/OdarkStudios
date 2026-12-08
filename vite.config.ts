import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // './' garante que os assets funcionem no GitHub Pages (project site/subpasta)
  base: './',
  plugins: [react(), tailwindcss()],
})
