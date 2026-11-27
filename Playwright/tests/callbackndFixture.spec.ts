import {test} from '@playwright/test';

test('Page fixture',async({page})=>
{
    await page.goto("http://www.amazon.in/")

})
