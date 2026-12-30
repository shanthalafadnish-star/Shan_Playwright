import { test, expect } from '@playwright/test';

test('Check if user API works', async ({ request }) => {
  // 1. Ask the server for user #1 (GET)
  const response = await request.get('https://jsonplaceholder.' + 'typicode.com/users/1');


  // 2. Check that the server said "200 OK"
  expect(response.status()).toBe(200);

  // 3. Open the JSON box and check the user's name
  const data = await response.json();
  expect(data.name).toBe('Leanne Graham');
});
