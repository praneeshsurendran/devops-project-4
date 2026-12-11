import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  test: {
    environment: 'jsdom',
    setupFiles: './tests/setup.js',
    coverage: { provider: 'v8', reporter: ['text', 'lcov', 'html'] }
  }
});
