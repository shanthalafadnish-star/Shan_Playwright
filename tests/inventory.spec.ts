import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';


test.describe('Login Page Tests', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;


  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test.afterEach(async ({ page }, testInfo) => {
    console.log(`Finished "${testInfo.title}" with status: ${testInfo.status}`);
  });

  test('user can see inventory page after login', async ({ page }) => {
    await expect(page).toHaveURL(/.*inventory.html/);
  });

  test('user can add a bag to the cart', async () => {
    await inventoryPage.addbackpacktoCart();
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

});