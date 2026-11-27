
import { test, Page } from '@playwright/test';

test('event', async ({ browser }) => {

    const context = await browser.newContext();
    const page: Page = await context.newPage();

    await page.goto('https://demoapps.qspiders.com/ui/browser/newTab?sublist=1');
   
    const tabPromise = page.waitForEvent('popup');

    await page.getByRole('button').first().click();

    const tab = await tabPromise;

    
    console.log(tab.url());

});