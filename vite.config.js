import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const fromRoot = (file) => fileURLToPath(new URL(file, import.meta.url))

export default defineConfig({
  base: './',
  plugins: [react()],
  resolve: {
    alias: { '@': fromRoot('./src') },
  },
  build: {
    rollupOptions: {
      input: {
        home: fromRoot('./index.html'),
        smartpharma: fromRoot('./work/smartpharma360-offline-billing/index.html'),
        orderplus: fromRoot('./work/orderplus-b2b-ordering/index.html'),
        resume: fromRoot('./resume/index.html'),
      },
    },
  },
})
