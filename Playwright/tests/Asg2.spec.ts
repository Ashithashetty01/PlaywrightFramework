import { test } from "@playwright/test";
test('radio button',async({browser})=>
{
   const context= await browser.newContext()
   const page= await context.newPage();
  
  
  await page.goto("https://demoqa.com/automation-practice-form")
  await page.locator("//label[.='Female']").check()

await page.waitForTimeout(1000)
await page.locator("//label[.='Male']").check()


await page.waitForTimeout(1000)
console.log(await page.locator("//label[.='Male']").isChecked())



})

