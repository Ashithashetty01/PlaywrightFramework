import {test} from '@playwright/test'
test('event ',async({browser})=>
{
    const context=await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://demoapps.qspiders.com/ui/login")

    await page.locator('#email').waitFor({state:'visible'});
    await page.locator
})