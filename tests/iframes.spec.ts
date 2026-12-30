import { test, expect } from '@playwright/test';

test('3. Handle Iframes with frameLocator', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.' + 'com/iframe');

  // 1. Point directly inside the iframe using its ID or CSS selector
  const editorFrame = page.frameLocator('#mce_0_ifr');

  // 2. Assert on or interact with elements INSIDE the iframe
  const textArea = editorFrame.locator('#tinymce');
  await expect(textArea).toHaveText('Your content goes here.');

  // 3. Elements OUTSIDE the iframe still work normally with `page`!
  await expect(page.getByRole('heading', { name: 'An iFrame containing the TinyMCE WYSIWYG Editor' })).toBeVisible();
});
