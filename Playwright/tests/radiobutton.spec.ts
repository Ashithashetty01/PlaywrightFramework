import { test } from "@playwright/test";
test('radio button',async({browser})=>
{
   const context= await browser.newContext()
   const page= await context.newPage();
  await page.goto("https://demoapps.qspiders.com/ui/radio?sublist=0")
  
  
await page.locator("#attended").check()
await page.waitForTimeout(1000)

await page.locator('//input[@id="attended_a"]').check()

await page.waitForTimeout(1000)
await page.locator("#attended_b").check()

const ischecked = await page.locator("#attended").isChecked()
console.log(ischecked)
})

