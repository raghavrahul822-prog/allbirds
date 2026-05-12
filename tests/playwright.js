import { test, webkit } from '@playwright/test';

test('open Amazon, search backpacks, and count products', async ({ page }) => {
  await page.goto('https://www.amazon.com', { waitUntil: 'domcontentloaded' });
  await page.locator('#twotabsearchtextbox').fill('backpacks');
  await page.locator('#nav-search-submit-button').click();
  
  const resultItems = page.locator('div[data-component-type="s-search-result"]');
  await resultItems.first().waitFor({ state: 'visible', timeout: 20000 });

  const totalProducts = await resultItems.count();
  console.log(`Total products on the page: ${totalProducts}`);
});


// test('Handling windows',async () => {
//   const browser = await webkit.launch({ headless: true });
//   const context = await browser.newContext();
//   const page = await context.newPage();


//   await page.goto('https://www.amazon.com');
//   await page.fill('#twotabsearchtextbox', 'mobile phones ');
//   await page.keyboard.press('Enter');

//   const [newTab] = await Promise.all([
//     context.waitForEvent('page'),
//     page.click('//div[@data-cy="title-recipe"]')
//   ]);

//   await newTab.waitForLoadState();
//   await newTab.click('//span[@id="productTitle"]');

//   await browser.close();  
  

// })
