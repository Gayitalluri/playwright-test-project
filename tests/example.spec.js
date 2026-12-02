const { test, expect } = require('@playwright/test');

test.describe('Simple Playwright Test Suite', () => {
  test('should open example.com and check title', async ({ page }) => {
    await page.goto('https://example.com');

    await expect(page).toHaveTitle(/Example Domain/);

    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
    await expect(heading).toHaveText('Example Domain');
  });

  test('should check iframe element exists', async ({ page }) => {
    await page.goto('https://example.com');

    const iframe = page.locator('iframe');
    await expect(iframe).toBeVisible();
  });
});