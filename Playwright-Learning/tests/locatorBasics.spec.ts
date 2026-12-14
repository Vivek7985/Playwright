import {test, expect} from '@playwright/test';

test ('Practice Username Locator', async ({page}) => {

    await page.goto("https://www.saucedemo.com/");

    // Find Username textbox
    const Username = page.locator('#user-name');

    // Enter Username
    await Username.fill('standard_user');

    // Verify username
    await expect(Username).toHaveValue('standard_user');

    // Clear username
    await Username.clear();

    // Verify empty value
    await expect(Username).toHaveValue('');
}
);