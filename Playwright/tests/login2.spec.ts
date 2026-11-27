
import { test, expect } from '@playwright/test';

import data from '../testdata/login2.json'

test('Valid and Invalid Login', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    for (const data1 of data.valid) {
        await page.goto(data1.url);
        await page.locator('#email').fill(data1.usn);
        await page.locator('#password').fill(data1.pwd);
        await page.locator('//button[@type="submit"]').click();
        
    }
        for (const data1 of data.invalid) {
        await page.goto(data1.url);
        await page.locator('#email').fill(data1.usn);
        await page.locator('#password').fill(data1.pwd);
        await page.locator('//button[@type="submit"]').click();
    }

});
