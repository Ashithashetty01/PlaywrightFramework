import {test} from '@playwright/test';
import login from '../pageobjectmodel/loginpage.page';
test('login using pom',async({page})=>
{
   let loginpage = new login(page)
await page.goto('https://practicetestautomation.com/practice-test-login/')
await loginpage.txtUsername.fill("student")
await loginpage.txtPassword.fill("Password123")
await loginpage.submit.click()
    
})
