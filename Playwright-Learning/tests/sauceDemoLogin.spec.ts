import { test, expect } from '@playwright/test';

test('SauceDemo Login Test', async ({page}) => {

    //Open Website
    await page.goto('https://www.saucedemo.com/');

    //Enter Username
    await page.getByPlaceholder('Username').fill('standard_user');

    //Enter Password
    await page.getByPlaceholder('Password').fill('secret_sauce');

    //Click Login Button
    await page.getByRole('button', {name: 'Login'}).click();
    //Verify Successful Login
    await expect(page).toHaveURL(/inventory/);

    //Verify Page Heading 
    await expect(page.getByText('Products')).toBeVisible();

}

)