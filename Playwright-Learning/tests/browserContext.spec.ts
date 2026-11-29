
import { test, expect, chromium } from '@playwright/test';

test('Browser Context and Page Demo', async () => {

    // Step 1: Launch Browser
    const browser = await chromium.launch({
        headless: false
    });

    // Step 2: Create First Context
    const context1 = await browser.newContext();

    // Step 3: Create First Page
    const page1 = await context1.newPage();

    // Step 4: Open Google
    await page1.goto('https://www.google.com');

    console.log("Page 1 Title:", await page1.title());

    // Step 5: Create Second Context
    const context2 = await browser.newContext();

    // Step 6: Create Second Page
    const page2 = await context2.newPage();

    // Step 7: Open Wikipedia
    await page2.goto('https://www.wikipedia.org');

    console.log("Page 2 Title:", await page2.title());

    // Step 8: Verify Page Titles
    await expect(page1).toHaveTitle(/Google/);
    await expect(page2).toHaveTitle(/Wikipedia/);

    // Step 9: Close Browser
    await browser.close();

});
