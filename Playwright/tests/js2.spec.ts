
import { test, expect } from '@playwright/test';

import fs from 'fs';
import path from 'path';

const datafile = fs.readFileSync(   
    path.join(__dirname, '../testdata/js2.json'),'utf-8'); 
const js1 = JSON.parse(datafile);
test('write file ',async({browser})=>
{
    const context= await browser.newContext()
   const page= await context.newPage();
   
   for(const js2 of js1) {
   await page.goto(js1.url)
    await page.locator('#username').fill(js2.name)
    await page.locator('#password').fill(js2.password)
    await page.locator('#submit').click()
   }

  
})