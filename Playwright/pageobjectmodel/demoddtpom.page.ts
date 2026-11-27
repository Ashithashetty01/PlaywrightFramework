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
async name(firstname:string,lastname:string,email:string)
{
    await this.page.goto('https://demoqa.com/automation-practice-form')
    await this.firstname.fill(firstname)
    await this.lastname.fill(lastname)
    await this.email.fill(email)
}
async g(gender:string)
{
    await this.page.getByText(gender,{exact:true}).click()

}
async date()
{
    await this.dateofbirth.click()
    await this.page.locator('//select[@class="react-datepicker__month-select"]').selectOption("5")
    await this.page.locator('//select[@class="react-datepicker__year-select"]').selectOption("2004")
}

async radio(hobbies:string)
{
    
    await this.page.getByText(hobbies,{exact:true}).click();
}


async txt(mobile:string,subject:string,address:string)
{
    await this.phone.fill(mobile)
    await this.subject.fill(subject)
    await this.page.getByText(subject, {exact:true}).click();

    await this.currentaddress.fill(address)
}   
async drop(state:string,city:string)
{
    await this.page.locator('#state').click();
    await this.page.getByText(state, {exact:true}).click();

    await this.page.locator('#city').click();
    await this.page.getByText(city, {exact:true}).click();
}
    async btn()
    {
          await this.submit.click();
    }
    
}


export default login