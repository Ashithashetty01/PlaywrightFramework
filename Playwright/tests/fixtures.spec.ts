import {test} from '@playwright/test';
test('Page fixture',async({page})=>
{
    await page.goto('https://www.shoppersstack.com/')
});

// import {test} from '@playwright/test';
test('Browser version ',async({browser})=>
{
 const version =browser.version();
 console.log(version)
});