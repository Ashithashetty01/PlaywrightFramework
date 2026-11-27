import { test } from '@playwright/test';

test('New Window', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://demoapps.qspiders.com/ui/browser?sublist=0');

    // Wait for popup event
    const windowPromise = page.waitForEvent('popup');

    // Click first View More button
    await page.getByRole('button', { name: /view more/i }).first().click();

    // Capture new window
    const window1 = await windowPromise;
  
    console.log( window1.url());

   

});