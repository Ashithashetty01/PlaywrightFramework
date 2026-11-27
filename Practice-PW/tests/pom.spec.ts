import {test} from '@playwright/test'
import practice from '../pageobjectmodel/pom.page'
 test('practice',async({page})=>
{
    let loginpage= new practice(page)
    await page.goto('https://eventhub.rahulshettyacademy.com/register')
    await loginpage.reg()
    await loginpage.book()
})
