import { test } from "@playwright/test";
test('page details',async({page})=>
{
    await page.goto("https://www.amazon.com/");
    //await page.goto("https://google.com/")
    // await page.waitForTimeout(10000);
    // await page.reload()
    // await page.waitForTimeout(10000);
    // await page.goBack()
    // await page.waitForTimeout(10000);
    // await page.goForward()
    const title =await page.title()
    console.log(title)
    const url = page.url()
    console.log(url)
    await page.close()
    await page.setViewportSize({
        width:400,
        height:400
    })
    console.log(page.viewportSize())
})
