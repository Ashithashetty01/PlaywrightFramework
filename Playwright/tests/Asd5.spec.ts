import { test } from "@playwright/test";
test('check box',async({browser})=>
{
   const context= await browser.newContext()
   const page= await context.newPage();
  
await page.goto("https://demoqa.com/checkbox")
await page.goto("https://demoqa.com/radio-button")
page.goBack()
await page.locator("//span[@class='rc-tree-checkbox']").check()
await page.waitForTimeout(10000)
page.goForward()
await page.locator("#impressiveRadio").check()
await page.waitForTimeout(1000)
// const ischecked = await page.locator("//span[.='Home']").isChecked()
// console.log(ischecked)
})

  