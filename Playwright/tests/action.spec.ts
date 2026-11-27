import { test } from "@playwright/test";
test('Browser opening',async ({browser})=>
{
    const context= await browser.newContext();
    const page = await context.newPage();
     await page.goto("https://www.amazon.in/");
    await page.locator('//input[@name="field-keywords"]').fill("samsung")

    await page.waitForTimeout(1000)
    await page.locator('//input[@id="nav-search-submit-button"]').click()
    await page.waitForTimeout(1000)


//     const page1 =await context.newPage();
//     await page1.goto("https://demoapps.qspiders.com/ui/login")
//     await page1.waitForTimeout(1000)
//    await page1.getByText("Check Box",{exact:true}).click()
//    await page1.waitForTimeout(1000)
    
})    