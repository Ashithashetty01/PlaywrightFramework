import { test } from "@playwright/test";
test('check box',async({browser})=>
{
   const context= await browser.newContext()
   const page= await context.newPage();
  
await page.goto("https://demoqa.com/automation-practice-form")
await page.locator("//label[.='Reading']").check()
await page.locator("//label[.='Music']").check()
await page.locator("//label[.='Reading']").click()
await page.waitForTimeout(10000)

const ischecked = await page.locator("//label[.='Reading']").isChecked()
console.log(ischecked)
})

