import { test } from "@playwright/test";
test('check box',async({browser})=>
{
   const context= await browser.newContext()
   const page= await context.newPage();
await page.goto("https://demoapps.qspiders.com/ui/checkbox?sublist=0")

await page.locator("#domain_a").check()
await page.locator("#domain_a").click()
await page.waitForTimeout(10000)
await page.locator("#domain_a").uncheck()
const ischecked = await page.locator("#domain_a").isChecked()
console.log(ischecked)
})


