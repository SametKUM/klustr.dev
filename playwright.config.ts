import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4397'

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  workers: 1,
  use: {
    baseURL,
    channel: 'chromium',
    launchOptions: { executablePath: process.env.CHROME_PATH },
  },
  webServer: {
    command: 'npm run preview -- --ignore-lock --host 127.0.0.1 --port 4397',
    url: baseURL,
  },
})
