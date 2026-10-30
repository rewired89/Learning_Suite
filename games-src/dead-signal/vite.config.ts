import path from 'path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Classic IIFE bundle (no ES modules) so the built game opens straight from file:// with a double click.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 3000 },
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  build: {
    outDir: '../../CircuitGuide/games/dead-signal',
    emptyOutDir: true,
    chunkSizeWarningLimit: 2000,
    rollupOptions: { output: { format: 'iife', inlineDynamicImports: true } },
  },
})
