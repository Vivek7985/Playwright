import { test, expect } from '@playwright/test';

test('Google Assertions Test', async ({ page }) => {

    // Open Google
    await page.goto('https://www.google.com');

    // Verify Page Title
    await expect(page).toHaveTitle(/Google/);

    // Verify Page URL
    await expect(page).toHaveURL(/google\.com/);

    // verify Seach box visibility
    const searchBox = page.getByRole ('combobox', {
       name: 'Search' 
    });

    await expect(searchBox).toBeVisible();

    // Verify Search Box Enabled
    await expect(searchBox).toBeEnabled();

    console.log("All Assertions Passed");
});