import { test, expect } from '../fixtures/baseTest';
import products from '../test-data/products.json';

test.describe('Data-Driven Cart Tests', () => {
  // Loops through each object in products.json and creates a separate test
  for (const data of products) {
    test(`${data.testName}`, async ({ page, cartPage }) => {
      await page.goto('https://www.saucedemo.com' + '/inventory.html');

      // Dynamically locate the product card by name and click its 'Add to cart' button
      const productCard = page.locator('.cart_item').filter({ hasText: data.productName });
      await productCard.getByRole('button', { name: 'Add to cart' }).click();

      // Open cart and verify the dynamic product name and price
          // Open cart and verify the dynamic product name and price
    await page.locator('.shopping_cart_link').click();
    const cartItem = page.locator('.cart_item').filter({ hasText: data.productName });
    await expect(cartItem.locator('.inventory_item_name')).toHaveText(data.productName);
    await expect(cartItem.locator('.inventory_item_price')).toHaveText(data.price);

    });
  }
});
