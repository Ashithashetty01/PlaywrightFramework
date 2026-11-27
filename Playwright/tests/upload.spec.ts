
import { test, Page } from '@playwright/test';

test('event', async ({ browser }) => {

    const context = await browser.newContext();
    const page: Page = await context.newPage();

    await page.goto('https://demoapps.qspiders.com/ui/fileUpload?sublist=0');
   
    await page.locator('//input[@type="file"]').setInputFiles('C:/Users/ashit/OneDrive/Documents/Aash.docx')
await page.waitForTimeout(1000)
});

