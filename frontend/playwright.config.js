import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/system',
  use: { baseURL: 'http://localhost:5173', headless: true },
  webServer: {
    command: 'npm run dev -- --host localhost',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
    timeout: 30_000
  }
});
