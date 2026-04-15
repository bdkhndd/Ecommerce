import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // <-- Үүнийг нэмсэн

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // <-- Үүнийг нэмсэн
  ],
})