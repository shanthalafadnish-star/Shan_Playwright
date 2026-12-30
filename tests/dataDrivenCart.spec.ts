import { test, expect } from '../fixtures/baseTest';
import products from '../test-data/products.json';

test.describe('Data-Driven Cart Tests', () => {
  // Loops through each object in products.json and creates a separate test
  for (const data of products) {
    test(`${data.testName}`, async ({ page, cartPage }) => {
      await page.goto('https://www.saucedemo.com' + '/inventory.html');

      // Dynamically locate the product card by name and click its 'Add to cart' button
          // 1. On the INVENTORY page, use '.inventory_item'
    const productCard = page.locator('.inventory_item').filter({ hasText: data.productName });
    await productCard.getByRole('button', { name: 'Add to cart' }).click();

    // 2. Open CART, then use '.cart_item'
    await page.locator('.shopping_cart_link').click();
    const cartItem = page.locator('.cart_item').filter({ hasText: data.productName });
    await expect(cartItem.locator('.inventory_item_name')).toHaveText(data.productName);
    await expect(cartItem.locator('.inventory_item_price')).toHaveText(data.price);


    });
  }
});
