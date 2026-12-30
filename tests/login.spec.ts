import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/login.page';

test('user can log in using POM', async ({ page }) => {
const loginPage = new LoginPage(page);
await loginPage.goto();
await loginPage.login('standard_user', 'secret_sauce');
});