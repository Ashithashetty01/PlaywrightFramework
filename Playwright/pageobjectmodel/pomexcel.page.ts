import {Page,Locator} from '@playwright/test'

class practice
{
    page:Page
    email:Locator
    pwd:Locator
    cfmpwd:Locator
    createacc:Locator
    booknow:Locator
    fname:Locator
    emailId:Locator
    phone:Locator
    cfmbooking:Locator
    details:Locator
constructor(page:Page)
{
    this.page=page
    this.email=page.locator('#register-email')
    this.pwd=page.locator('#register-password')
    this.cfmpwd=page.getByPlaceholder('Repeat your password')
    this.createacc=page.getByRole('button',{name:'Create Account'})
    this.booknow=page.locator('#book-now-btn')

    this.fname=page.locator('#customerName')
    this.emailId=page.locator('#customer-email')
    this.phone=page.locator('#phone')
    this.cfmbooking=page.getByRole('button',{name:'Confirm Booking'})
    this.details=page.getByRole('button',{name:'View My Bookings'})
}
async reg(email:string,pwd:string,cfmpwd:string)
{
    await this.page.goto('https://eventhub.rahulshettyacademy.com/register')
    await this.email.fill(email)
    await this.pwd.fill(pwd)
    await this.cfmpwd.fill(cfmpwd)
    await this.createacc.click()
}
async book(fname:string,emailId:string,phone:string)
{
    await this.booknow.nth(1).click()

    await this.fname.fill(fname)
    await this.emailId.fill(emailId)
     await this.phone.fill(phone)
     await this.cfmbooking.click()
     await this.details.click()
}

} export default practice