import { test } from "@playwright/test";
test('Browser opening',async ({browser})=>
{
    const context= await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.amazon.com/")
    const browserContext = browser.contexts()
    console.log(browserContext)
    // const browserType = browser.browserType()
    // console.log(browserType.name())
    // await browser.close();
    const version = await browser.version()
    console.log(version)
   console.log(browser.isConnected())
   await browser.close()
console.log(browser.isConnected())
})