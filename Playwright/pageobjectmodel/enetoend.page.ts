import {Page,Locator} from '@playwright/test';
//Page is the type that represents a browser page.
//Locator is the type used to identify webpage elements.

class swag{
 page:Page    // page stores the playwright page object
 username:Locator  // username is class property it should store locator object
 password:Locator
btn1:Locator
additem:Locator
 cart:Locator
 checkout:Locator
 firstname:Locator
 lastname:Locator
 zipcode:Locator
 continue:Locator
finish:Locator

constructor(page:Page) //is a parameter that receives the Playwright page object
{
    this.page=page // this is class property nd page constructor parameter
    this.username=page.locator('#user-name')
    this.password=page.locator('#password')
    this.btn1=page.locator('#login-button')
    this.additem=page.locator('#add-to-cart-sauce-labs-bolt-t-shirt')//this.cart=page.grtbyrole('button',{name})
    this.cart=page.locator('[data-test="shopping-cart-link"]')
    this.checkout=page.getByRole('button',{name:"Checkout"})
    this.firstname=page.locator('#first-name')
    this.lastname=page.locator('#last-name')
    this.zipcode=page.getByPlaceholder('Zip/Postal Code')
    this.continue=page.locator('#continue')
    this.finish=page.getByRole('button',{name:"finish"})
    // this.submit=page.locator('#submit')


}
async name(username:string,password:string)
{ //We don't want to hardcode username and password inside this method.
    // We can pass values whenever we call it.
    await this.page.goto('https://www.saucedemo.com/')
    await this.username.fill(username)
    await this.password.fill(password)
    await this.btn1.click();
}
async add(){
    await this.additem.click() // select container and then use nth()
    // async add(n) await this.cart.nth(n).click()
    await this.cart.click()
    await this.checkout.click()
}
    async details(firstname:string,lastname:string,zipcode:string)
    { await this.firstname.fill(firstname)
    await this.lastname.fill(lastname)
    await this.zipcode.fill(zipcode)
    await this.continue.click()
    await this.finish.click()
}
   

    async pdf()
    {
        const dow =this.page.waitForEvent('download');
    await this.page.locator('#generate-pdf-order').click()
    const download= await dow
    console.log(download.suggestedFilename())
    }
    
}


export default swag