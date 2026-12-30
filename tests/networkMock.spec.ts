import { test, expect } from '@playwright/test';

test('1. Mock API response (replace server data completely)', async ({ page }) => {
  // Intercept the API request BEFORE opening the page
  await page.route('**/api/v1/fruits', async (route) => {
    await route.fulfill({
      json: [
        { name: 'Mango', id: 101 },
        { name: 'Dragonfruit', id: 102 },
      ],
    });
  });

  // Navigate to the demo page (using '+' so the full path stays intact)
  await page.goto('https://demo.playwright.' + 'dev/api-mocking');

  // Verify the UI displays our mocked fruits instead of the server's list
  await expect(page.getByText('Mango')).toBeVisible();
  await expect(page.getByText('Dragonfruit')).toBeVisible();
});

test('2. Intercept & modify real API response (keep real data + add one item)', async ({ page }) => {
  await page.route('**/api/v1/fruits', async (route) => {
    // 1. Let the request hit the real server and grab its real response
    const response = await route.fetch();
    const realFruits = await response.json();

    // 2. Add our custom fruit to the real list
    realFruits.push({ name: 'Alphonso Mango', id: 999 });

    // 3. Send the modified list back to the browser
    await route.fulfill({ response, json: realFruits });
  });

  await page.goto('https://demo.playwright.' + 'dev/api-mocking');

  // Both a real server fruit ("Strawberry") and our injected fruit appear!
  await expect(page.getByText('Strawberry')).toBeVisible();
  await expect(page.getByText('Alphonso Mango')).toBeVisible();
});
