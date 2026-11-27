import { test } from "@playwright/test";
//launch the browser
test('custom drop down',async({browser})=>
{
   const context= await browser.newContext()
   const page= await context.newPage();
//Navigate to the browser
await page.goto("https://www.amazon.com/");
await page.waitForTimeout(3000)
//locate the searchbar textbox .................    
await page.locator("[name='field-keywords']").fill("watch")
 await page.waitForTimeout(3000)
const elements = await page.locator('.s-suggestion-container').all()
 await page.waitForTimeout(10000);
console.log(elements.length)
for(const element of elements){
  const text = await element.allTextContents()
  console.log(text)
   
 }
});

