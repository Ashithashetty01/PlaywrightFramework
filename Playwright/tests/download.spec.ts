
import { test, Page } from '@playwright/test';

test('event', async ({ browser }) => {

    const context = await browser.newContext();
    const page: Page = await context.newPage();

    await page.goto('https://demoapps.qspiders.com/ui/download?sublist=0');
   const [c2]= await Promise.all([
    page.waitForEvent('download'),

    await page.locator('#writeArea').fill("Hello Ashitha"),
    await page.getByRole('button').click()

   ])
    
    console.log(c2.suggestedFilename());
    
    // const dow =page.waitForEvent('download');
    // await page.locator('#writeArea').fill("Hello Ashitha"),
    // await page.getByRole('button').click()
    // const download= await dow
    // console.log(download.suggestedFilename())

});