// @ts-check

import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  // Global Timeout
  timeout: 60000,

  // Run tests sequentially
  fullyParallel: false,

  // Run one worker only
  workers: 1,

  // HTML Report
  reporter: 'html',

  use: {

    // Base URL
    baseURL: 'https://www.demoblaze.com/',

    // Browser Settings
    headless: false,

    // Slow execution for stability
    actionTimeout: 15000,

    // Screenshot on failure
    screenshot: 'only-on-failure',

    // Record video on failure
    video: 'retain-on-failure',

    // Trace for debugging
    trace: 'on-first-retry',
  },

  projects: [

    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    // Uncomment later after framework stabilizes

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],
});