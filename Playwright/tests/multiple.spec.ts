import {test} from '@playwright/test'
import excel from 'exceljs'
test('writing scripts',async()=>{
    const book=new excel.Workbook();
    await book.xlsx.readFile("testdata/test1.xlsx");//await book.getworksheet
    const sheet=await book.addWorksheet("test4");//if we want to add  new data to same worksheet means use getworksheet
    const data= ['apple','Mango','pine']
    for (let i = 0; i < data.length; i++) {

        sheet.getRow(i + 2).getCell(i+1).value = data[i];

    }
    await book.xlsx.writeFile("testdata/test1.xlsx");
})


