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
async login1()
{
    await this.page.goto('https://practicetestautomation.com/practice-test-login/')
    await this.txtUsername.fill('student')
    await this.txtPassword.fill('Password123')
    await this.submit.click();
}


}
export default login