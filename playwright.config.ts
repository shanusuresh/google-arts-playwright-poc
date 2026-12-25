import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: './tests/smoke',

  timeout: 30000,

  expect: {
    timeout: 10000,
  },

  fullyParallel: false,

  workers: 1,

  retries: 0,

  reporter: [
    ['list'],
    [
      'html',
      {
        outputFolder: 'playwright-report',
        open: 'never'
      }
    ],
  ],

  use: {
    baseURL: 'https://artsandculture.google.com',

    screenshot: 'only-on-failure',

    trace: 'retain-on-failure',

    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    {
      name: 'Mobile Chrome',
      use: {
        ...devices['Pixel 7'],
        browserName: 'chromium',
      },
    },
  ],

});