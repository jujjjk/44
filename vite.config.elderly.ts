import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  base: './',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: 'dist/elderly',
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'elderly.html'),
      },
    },
  },
  server: {
    port: 3000,
    open: '/elderly.html',
  },
})
