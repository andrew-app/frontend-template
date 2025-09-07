/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from "path"
import tailwindcss from "@tailwindcss/vite"
import { tanstackRouter } from '@tanstack/router-plugin/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), tanstackRouter({
    target: 'react',
    autoCodeSplitting: true,
  }),],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    include: ['**/*.test.tsx', '**/*.test.ts'],
    globals: true,
    coverage: {
      provider: 'istanbul',
      reporter: ['html'],
      exclude: [
        '**/main.tsx/**',
        '**/components/ui/**', 
        '**/__tests__/**',
      ]
    },
    environment: 'jsdom',
    setupFiles: './src/__tests__/setup.ts',
  },
})
