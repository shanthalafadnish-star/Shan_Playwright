import { test, expect } from '../fixtures/baseTest';

test.describe("End to End Test from Login till Checkout", () => {

    test('user can checkout', async ({ page, inventoryPage, cartPage }) => {
        // In tests/cart.spec.ts:
        await page.goto('https://www.saucedemo.com' + '/inventory.html');


        await inventoryPage.addbackpacktoCart();
        await inventoryPage.openCart();
        await expect(cartPage.cartItemName).toHaveText('Sauce Labs Backpack');
        await cartPage.clickCheckOut();
        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
    });

});
