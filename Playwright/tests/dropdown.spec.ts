import { test } from "@playwright/test";
test('dropdown',async({browser})=>
{
   const context= await browser.newContext()
   const page= await context.newPage();
await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")
await page.locator("#select3").selectOption("India")
await page.waitForTimeout(1000)
//await page.locator('//select[@id="select3"]').selectOption("Canada")
await page.locator("#select3").selectOption("India")


})

