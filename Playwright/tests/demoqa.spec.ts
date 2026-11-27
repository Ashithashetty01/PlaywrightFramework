import {test} from '@playwright/test';
import login from '../pageobjectmodel/demoqa.page';
test('login using pom',async({page})=>
{
   let loginpage = new login(page)
await loginpage.name()
await loginpage.g()
await loginpage.date()
await loginpage.radio()
await page.waitForTimeout(1000)
await loginpage.txt()
await page.waitForTimeout(1000)
await loginpage.drop()
await page.waitForTimeout(1000)
await loginpage.btn()

})