/// <reference types="vitest" />
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,                 // Allows `expect` without import
    environment: 'jsdom',          // Simulates browser DOM
    setupFiles: './src/setupTests.ts', // Optional, same as Jest
    css: true,                     // CSS modules handled natively
  },
});
