import { test } from "@playwright/test";
test('page details',async({page})=>
{
    await page.goto("https://practicetestautomation.com/practice-test-login/");
   
 await page.locator("#username").fill("student")
 await page.waitForTimeout(1000)
 await page.locator("#password").fill("Password123")
 await page.waitForTimeout(1000)

   await page.locator("#submit").click()
   

})

//pom data driven testing     