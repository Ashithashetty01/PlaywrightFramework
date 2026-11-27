import {test} from '@playwright/test';
import login from '../pageobjectmodel/demoddtpom.page';
import fs from 'fs'
import path from 'path'
 const datafile=fs.readFileSync(path.join(__dirname,'../testdata/login.json'),'utf-8')  
 const js1= JSON.parse(datafile)
test('login using pom',async({page})=>
{
   let loginpage = new login(page)
   for(let data of js1.student1)
   {
    await page.goto(data.url)
    await loginpage.name(data.firstname,data.lastname,data.email)
    await loginpage.g(data.gender)
    await loginpage.date()
await loginpage.radio(data.hobbies)
await page.waitForTimeout(1000)
await loginpage.txt(data.mobile,data.subject,data.address)
await page.waitForTimeout(1000)
await loginpage.drop(data.state,data.city)
await page.waitForTimeout(1000)
await loginpage.btn()
  await page.setDefaultTimeout
    
   }
})