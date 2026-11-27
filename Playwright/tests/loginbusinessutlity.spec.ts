import {test} from '@playwright/test';
import login from '../pageobjectmodel/loginbusiness1.page';
test('login using pom',async({page})=>
{
   let loginpage = new login(page)
await loginpage.login1()

})