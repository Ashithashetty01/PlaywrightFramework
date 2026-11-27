import {Page,Locator} from '@playwright/test';

class login{
 page:Page
 firstname:Locator
 lastname:Locator
 email:Locator
 submit:Locator
 gender:Locator
 phone:Locator
 dateofbirth:Locator
 subject:Locator
 hobbies:Locator
 currentaddress:Locator
 state:Locator
  city:Locator 

constructor(page:Page)
{
    this.page=page
    this.firstname=page.locator('#firstName')
    this.lastname=page.locator('#lastName')
    this.email=page.locator('#userEmail')
    this.gender=page.locator('//input[@value="Female"]')
    this.phone=page.locator('#userNumber')
    this.dateofbirth=page.locator('#dateOfBirthInput')
    this.subject=page.locator('#subjectsInput')
    this.hobbies=page.locator('#hobbies-checkbox-3')
    this.currentaddress=page.locator('#currentAddress')
    this.state=page.locator('//div[@id="react-select-3-placeholder"]')
    this.city=page.locator('//div[@id="city"]')
    this.submit=page.locator('#submit')


}
async name()
{
    await this.page.goto('https://demoqa.com/automation-practice-form')
    await this.firstname.fill('Ashitha')
    await this.lastname.fill('Shetty')
    await this.email.fill('ashitha@gmail.com')
}
async g()
{
    await this.gender.check()

}
async radio()
{
    await this.hobbies.check()
}
async date()
{
    await this.dateofbirth.click()
    await this.page.locator('//select[@class="react-datepicker__month-select"]').selectOption("6")
    await this.page.locator('//select[@class="react-datepicker__year-select"]').selectOption("2004")
    await this.page.locator('//div[contains(@class,"react-datepicker__day") and text()="27" and not(contains(@class,"outside-month"))]').click();
    
}

async txt()
{
    await this.phone.fill("8775567869")
    await this.subject.fill('Hindi')
    await this.page.getByText('Hindi', {exact:true}).click();

    await this.currentaddress.fill('kumbarahalli, Aldur post chikmagaluru')
}   
async drop()
{
    await this.page.locator('#state').click();
    await this.page.getByText('Uttar Pradesh', {exact:true}).click();

    await this.page.locator('#city').click();
    await this.page.getByText('Lucknow', {exact:true}).click();
}
    async btn()
    {
          await this.submit.click();
    }
    
}

export default login