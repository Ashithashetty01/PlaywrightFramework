import { test } from "@playwright/test";
test('page details',async({page})=>
{
    await page.goto("https://www.icc-cricket.com/rankings");
   
let name="Joe";
    const player = await page.locator(`//span[text()='${name}']/ancestor::td/preceding-sibling::td[@class='w-16 pl-2 text-left align-middle']/div/span[@class='text-xs font-extrabold uppercase text-primary pr-2']`).textContent()
   console.log(player);
   

})