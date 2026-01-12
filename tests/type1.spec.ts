interface LoginData {
    username: string;
    password: string;
}

const user: LoginData = {
    username: 'tomsmith',
    password: 'SuperSecretPassword!',
};

import { test, expect } from '@playwright/test';   

test('user login', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');
    await page.locator('#username').fill(user.username);
    await page.locator('#password').fill(user.password);
    await page.locator('button[type="submit"]').click();

    await expect(page.locator('#flash')).toContainText('You logged into a secure area!');

});
