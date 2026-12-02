const { test, expect } = require('@playwright/test');

test.describe('Simple Playwright Test Suite', () => {
  test('should open example.com and check title', async ({ page }) => {
    await page.goto('https://example.com');

    await expect(page).toHaveTitle(/Example Domain/);
  });
});