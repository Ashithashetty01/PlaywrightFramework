import {test} from '@playwright/test'
test('frames ',async({browser})=>
{
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://demoapps.qspiders.com/ui/frames/nested?sublist=1")
    const f1= await page.locator('iframe').nth(0).contentFrame()
     const usn1 = await f1.getByText('Admin@gmail.com').textContent()
     const confirm = f1.getByText('Admin@1234').textContent()
     const pwd = f1.getByText('Admin@1234').textContent()
    const f2 = await page.locator('iframe').nth(1).contentFrame()
    await f2.locator('#email').nth(0).fill(usn1!)

})