
import { test, expect } from '@playwright/test';

import fs from 'fs';
import path from 'path';

const datafile = fs.readFileSync(   
    path.join(__dirname, '../testdata/js1.json'),'utf-8'); 
const js1 = JSON.parse(datafile);
test('write file ',async({browser})=>
{
    const context= await browser.newContext()
   const page= await context.newPage();
    await page.goto(js1.url)
    await page.locator('#username').fill(js1.name)
    await page.locator('#password').fill(js1.password)
    await page.locator('#submit').click()


  
})