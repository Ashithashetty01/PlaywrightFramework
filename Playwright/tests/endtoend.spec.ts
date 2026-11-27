import {test} from '@playwright/test';

import fs from 'fs'
import path from 'path'
import swag from '../pageobjectmodel/enetoend.page';
 const datafile=fs.readFileSync(path.join(__dirname,'../testdata/end.json'),'utf-8')  
 const js1= JSON.parse(datafile)
test('login using pom',async({page})=>
{
   let loginpage = new swag(page)  //When we create this object, the constructor executes
   // and receives the page from the Playwright test fixture
    await page.goto(js1.url)
    await loginpage.name(js1.username,js1.password)
    await loginpage.add()
    //for(i of cart.noofproduct){await loginpage.add(i)}

    await loginpage.details(js1.firstname,js1.lastname,js1.zipcode)
    await page.waitForTimeout(1000)
    await loginpage.pdf()

   
})