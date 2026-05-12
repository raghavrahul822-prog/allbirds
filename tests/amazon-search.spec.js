import { test, expect } from '@playwright/test';

test('open Amazon, search backpacks, and count products', async ({ page }) => {
  await page.goto('https://www.amazon.com/s?k=backpacks', { waitUntil: 'domcontentloaded' });

  const resultItems = page.locator('div[data-component-type="s-search-result"]');
  await expect(resultItems.first()).toBeVisible({ timeout: 20000 });

  const totalProducts = await resultItems.count();
  console.log(`Total products on the page: ${totalProducts}`);
  await expect(totalProducts).toBeGreaterThan(0);
});
