import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base so the built site works at hikkdev.github.io/cv/ and on a custom domain.
export default defineConfig({
  base: './',
  plugins: [react()],
})
