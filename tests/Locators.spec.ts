import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Swag Labs/);
   await page.waitForTimeout(5000);
  //await page.getByRole('link',{name : 'Get started'}).click();
  await page.getByLabel('Username').fill('standard_user');
   await page.waitForTimeout(5000);
  await page.getByLabel('Password').fill('secret_sauce');
   await page.waitForTimeout(5000);
  await page.getByRole('button', {name : 'Login'}).click();
   await page.waitForTimeout(2000);

});
