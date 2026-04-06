import { test, expect } from '@playwright/test';

test.beforeEach('verify login page title', async ({ page }) => {
  // Because baseURL is set in config, you can use relative path or just '/'
  await page.goto('/');

  // Get the title
  const title = await page.title();
  console.log('Page title:', title);

  // Assert the title
  await expect(page).toHaveTitle('OrangeHRM');

  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.locator('//*[@type="submit"]').click();
});

test('verify upgrade', async ({ context, page }) => {
  await page.locator("a[href*='upgrade-to-advanced']").click();
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
  ]);

  // Step 2: Wait until the new page is loaded
  await newPage.waitForLoadState();

  // Step 3: Get and assert the title of the new page
  const title = await newPage.title();
  console.log('New Page title:', title);

  await expect(newPage).toHaveTitle('Upgrade to Advanced from Open Source'); // Example assertion
});