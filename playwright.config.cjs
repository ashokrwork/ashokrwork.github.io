const { defineConfig, devices } = require('@playwright/test');

process.env.WEBSITE_TEST_PORT = process.env.WEBSITE_TEST_PORT || String(52000 + Math.floor(Math.random() * 10000));
const baseURL = `http://127.0.0.1:${process.env.WEBSITE_TEST_PORT}`;

module.exports = defineConfig({
  testDir: './browser',
  testMatch: '**/*.browser.cjs',
  use: { baseURL },
  webServer: {
    command: 'node browser/server.cjs',
    url: baseURL,
    reuseExistingServer: false
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } }
  ]
});
