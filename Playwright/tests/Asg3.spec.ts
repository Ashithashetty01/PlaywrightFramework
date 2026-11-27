import { test } from "@playwright/test";
test('dropdown',async({browser})=>
{
   const context= await browser.newContext()
   const page= await context.newPage();
await page.goto("https://demoqa.com/select-menu")
await page.locator('#oldSelectMenu').selectOption("Purple")
await page.waitForTimeout(1000)

})

