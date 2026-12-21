import { test, expect } from '@playwright/test';

test.beforeAll(() => {
    console.log('Before All!');
  })

  test.beforeEach(() => {
    console.log('Before Each!');
  })

  test.afterAll(() => {
    console.log('After All!');
  })

  test.afterEach(() => {
    console.log('After Each!');
  })

test.describe('First describe', () =>{

  test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
})


