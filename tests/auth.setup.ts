import {test as setup} from '../fixtures/baseTest';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({page, loginPage}) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await page.waitForURL(/inventory\.html/);
    await page.context().storageState({path : authFile});
    
});