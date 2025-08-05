// Simplified Playwright configuration for restricted environments
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 60000,
  expect: {
    timeout: 10000
  },
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 1,
  workers: 1,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['json', { outputFile: 'test-results/results.json' }]
  ],
  use: {
    baseURL: 'https://www.netflix.com',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: false, // Run in headed mode to see what's happening
    slowMo: 1000,    // Slow down operations for debugging
    // Additional options for better compatibility
    ignoreHTTPSErrors: true,
    bypassCSP: true,
  },

  // Single browser project for testing
  projects: [
    {
      name: 'chromium-debug',
      use: { 
        ...require('@playwright/test').devices['Desktop Chrome'],
        // Additional debugging options
        args: [
          '--disable-web-security',
          '--disable-features=VizDisplayCompositor',
          '--no-sandbox',
          '--disable-setuid-sandbox'
        ]
      },
    },
  ],
});