import { test, expect } from '@playwright/test';


test('2. Handle Multiple Tabs / New Window', async ({ page, context }) => {
  await page.goto('https://the-internet.herokuapp.' + 'com/windows');

  // 1. Start listening for the new tab AND click the link together
  const [newTab] = await Promise.all([
    context.waitForEvent('page'),
    page.getByRole('link', { name: 'Click Here' }).click(),
  ]);

  // 2. Wait for the new tab to finish loading
  await newTab.waitForLoadState();

  // 3. Interact with and assert on the NEW tab using `newTab`
  await expect(newTab.getByRole('heading', { name: 'New Window' })).toBeVisible();

  // 4. Your original tab (`page`) is still open—you can switch right back!
  await expect(page.getByRole('heading', { name: 'Opening a New Window' })).toBeVisible();
});
