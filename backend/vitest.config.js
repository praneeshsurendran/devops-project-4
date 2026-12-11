import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Integration tests clear the database, so don't run them alongside the system suite.
    fileParallelism: false,
    coverage: { provider: 'v8', reporter: ['text', 'lcov', 'html'] }
  }
});
