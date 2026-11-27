import {test} from '@playwright/test'
// import test1 from 'exceljs'
// test('excel',async()=>
// {  
    
//     const book=new test1.Workbook()
//     await book.xlsx.readFile("testdata/test1.xlsx") 
//    const sheet= await book.getWorksheet("test1")

//    const text1 =await sheet!.getRow(1).getCell(1).toString()
//     console.log(text1)

// })

// import { test } from '@playwright/test';

// test('Read application data', async ({ page }) => {

//     await page.goto('https://www.amazon.in/');

//     await page.locator('#twotabsearchtextbox').fill('laptops');

//     await page.keyboard.press('Enter');

//     //await page.waitForLoadState('domcontentloaded');
//  await page.waitForTimeout(3000)
//     const products = await page.locator(
//         'h2 a span'
//     ).allTextContents();
//     await page.waitForTimeout(3000)

//     console.log(products);

// });




// import excel from 'exceljs';

// test('Read multiple cells', async () => {

//     const book = new excel.Workbook();
//     await book.xlsx.readFile("testdata/test1.xlsx");

//     const sheet = book.getWorksheet("test1");

//     for (let i = 1; i <= sheet!.rowCount; i++) {

//         for (let j = 1; j <= 1; j++) {

//             const data = sheet!.getRow(i).getCell(j).text;

//             console.log(data);
//         }
//     }
// });

import excel from 'exceljs';

test('Excel data to Web Application', async ({ page }) => {

    // Read Excel file
    const book = new excel.Workbook();
    await book.xlsx.readFile('testdata/test1.xlsx');
    const sheet=await book.getWorksheet("test2")
    const data= ['Ashitha','ashithashetty0123@gmail.com','Bng','Ckm']
    for (let i = 0; i < data.length; i++) {

        sheet!.getRow(1).getCell(i+1).value = data[i];

    }
   await book.xlsx.writeFile("testdata/test1.xlsx");

    // Open application
    await page.goto('https://demoqa.com/text-box');

    // Read multiple rows

        const name = sheet!.getRow(1).getCell(1).toString();
        const email = sheet!.getRow(1).getCell(2).text;
        const currentaddress = sheet!.getRow(1).getCell(3).text;
        const permanentaddress = sheet!.getRow(1).getCell(4).text;

        // Enter data into application
        await page.locator('#userName').fill(name);
        await page.waitForTimeout(3000)
       await page.locator('#userEmail').fill(email);
       await page.waitForTimeout(3000)
       await page.locator('#currentAddress').fill(currentaddress);   
       await page.waitForTimeout(3000)
        await page.locator('#permanentAddress').fill(permanentaddress);
           await page.waitForTimeout(3000)
        // Submit form
        await page.locator('#submit').click();
           await page.waitForTimeout(3000)

        console.log(name, email, currentaddress,permanentaddress);
    
});
