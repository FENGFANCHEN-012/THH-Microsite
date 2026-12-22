import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import stories from './vite-plugin-stories.ts'

// Plain Vite config (the Figma Make version depends on Figma-only plugins
// and a .figma/make/site.json file that is not part of the export).
export default defineConfig({
  // Absolute base: with './', opening or refreshing /stories/jason-gwee looked for the scripts in
  // /stories/assets/ and showed a blank page. The site must sit at the root of its domain
  // (its /media/... image paths already need that).
  base: '/',
  plugins: [stories(), react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
