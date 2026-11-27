import {test} from '@playwright/test'
import test1 from 'exceljs'
test('excel',async()=>
{  
    
    const book=new test1.Workbook()
    await book.xlsx.readFile("testdata/test1.xlsx") 
   const sheet= await book.getWorksheet("test1")
   const text1 =await sheet!.getRow(1).getCell(1).toString()
    console.log(text1)//for multiple use loop

})
//for multiple use loop
    
    //reading and writing data practice for both single nd multiple elements
 test('writing scripts',async()=>{
    const book=new test1.Workbook();
    await book.xlsx.readFile("testdata/test1.xlsx");
    const sheet=await book.addWorksheet("test2");
    const text1 =sheet.getRow(2).getCell(2).value="Ashitha"
    await book.xlsx.writeFile("testdata/test1.xlsx");
})


// test('writing scripts',async()=>{
//     const book=new test1.Workbook();
//     await book.xlsx.readFile("testdata/test1.xlsx");
//     const sheet=await book.addWorksheet("test2");
//     const text1 =sheet.getRow(2).getCell(2).value="aaaaaa"
//     await book.xlsx.writeFile("testdata/test1.xlsx");
// })


//parameterisation