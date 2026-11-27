
import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

//const datafile = fs.readFileSync(
    //path.join(__dirname, '../testdata/js2.json'),'utf-8');//join the json to test script
//convert the json format to javascript object
//const js1 = JSON.parse(datafile);
import data from '../testdata/js2.json'

test('Valid and Invalid Login', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    for (const data1 of data.valid) {
        await page.goto(data1.url);
        await page.locator('#username').fill(data1.usn);
        await page.locator('#password').fill(data1.pwd);
        await page.locator('#submit').click();
        
    }
        for (const data1 of data.invalid) {
        await page.goto(data1.url);
        await page.locator('#username').fill(data1.usn);
        await page.locator('#password').fill(data1.pwd);
        await page.locator('#submit').click();
    }

});
