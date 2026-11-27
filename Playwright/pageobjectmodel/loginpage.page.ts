import {Page,Locator} from '@playwright/test';
class login{
 page:Page
 txtUsername:Locator
 txtPassword:Locator
 submit:Locator
constructor(page:Page)
{
    this.page=page
    this.txtUsername=page.locator('#username')
    this.txtPassword=page.locator('#password')
    this.submit=page.locator('#submit')
}

}
export default login 