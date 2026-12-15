import {test, expect} from '@playwright/test';

test ('GetByRole Locator Test', async ({page}) => {

    await page.goto('https://www.saucedemo.com/');

    // Find Login Button
    const loginButton = page.getByRole('button', {
        name : 'Login'
    });

    // Verify Login Button is visible 
    await expect(loginButton).toBeVisible();

    // Verify Login Button is enabled
    await expect(loginButton).toBeEnabled();
}

);