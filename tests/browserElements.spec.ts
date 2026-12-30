import { test, expect } from '@playwright/test';

test('1. Handle JS Alert, Confirm, and Prompt dialogs', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.' + 'com/javascript_alerts');

  // A. Simple Alert -> Read message and click OK
  page.once('dialog', async (dialog) => {
    expect(dialog.message()).toBe('I am a JS Alert');
    await dialog.accept();
  });
  await page.getByRole('button', { name: 'Click for JS Alert' }).click();
  await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');

  // B. Confirm Dialog -> Click Cancel (dismiss)
  page.once('dialog', async (dialog) => {
    await dialog.dismiss();
  });
  await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
  await expect(page.locator('#result')).toHaveText('You clicked: Cancel');

  // C. Prompt Dialog -> Type text and click OK
  page.once('dialog', async (dialog) => {
    await dialog.accept('Playwright Rockstars');
  });
  await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
  await expect(page.locator('#result')).toHaveText('You entered: Playwright Rockstars');
});
