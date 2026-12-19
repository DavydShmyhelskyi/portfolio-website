/* global process */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// VITE_BASE задає під-шлях для GitHub Pages (наприклад /portfolio-website/).
// Без змінної збірка працює з кореня, як на Vercel.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
})
