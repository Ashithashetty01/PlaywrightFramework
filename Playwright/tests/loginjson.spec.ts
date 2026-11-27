import {test} from '@playwright/test';
import login from '../pageobjectmodel/loginbusiness.page';

import fs from 'fs'
import path from 'path'
 const datafile=fs.readFileSync(path.join(__dirname,'../testdata/js2.json'),'utf-8')  
 const js1= JSON.parse(datafile)
test('login using pom',async({page})=>
{
   let loginpage = new login(page)
  
   for(let data of js1.valid)
   {
    await page.goto(data.url)
    await loginpage.login1(data.usn,data.pwd)
    
  
    
   }


})