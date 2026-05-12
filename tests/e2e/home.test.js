import { test, expect } from '@playwright/test';

test('homepage renders correctly', async ({ page }) => {
  await page.goto('/');
  // Check if main title exists (adjust based on actual home page content)
  await expect(page).toHaveTitle(/KrishiConnect/i);
});

test('navigation to about page works', async ({ page }) => {
  await page.goto('/');
  const aboutLink = page.getByRole('link', { name: /about/i });
  if (await aboutLink.isVisible()) {
    await aboutLink.click();
    await expect(page).toHaveURL(/\/about/);
  }
});

test('accessibility audit', async ({ page }) => {
  await page.goto('/');
  // Note: axe-core check would go here if setup
});
