import {test} from '@playwright/test'
import test1 from 'exceljs'
test('excel',async({page})=>
{  

    
    const un=new test1.Workbook()
    await un.xlsx.readFile("testdata/test2.xlsx") 
   const sheet= await un.getWorksheet("Sheet1")
   const text1 =await sheet!.getRow(1).getCell(1).toString()
    console.log(text1)
    
    const pwd=new test1.Workbook()
    await pwd.xlsx.readFile("testdata/test2.xlsx") 
   const sheet1= await pwd.getWorksheet("Sheet1")
   const text2 =await sheet1!.getRow(1).getCell(2).toString()
    console.log(text2)
await page.goto("https://practicetestautomation.com/practice-test-login/")
await page.locator('#username').fill(text1)
await page.waitForTimeout(1000)
await page.locator('#password').fill(text2)
await page.waitForTimeout(1000)
await page.locator('#submit').click()
await page.waitForTimeout(1000)

})