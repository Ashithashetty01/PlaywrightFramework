import { test } from "@playwright/test";
//launch the browser
test('custom drop down',async({browser})=>
{
   const context= await browser.newContext()
   const page= await context.newPage();
//Navigate to the browser
await page.goto("https://mail.google.com/mail/u/0/?hl=en#inbox");
//locate the searchbar textbox and fill mobile
await page.locator('[.="Select Gender"]').fill("male")
await page.waitForTimeout(3000)
// const elements = await page.locator('.search-suggestionList').all()
// await page.waitForTimeout(10000);
//  console.log(elements)
// for(const element of elements){
//   const text = await element.allTextContents()
//   console.log(text)
   
//  }
});

