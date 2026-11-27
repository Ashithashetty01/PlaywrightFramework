import {test} from '@playwright/test'
import text1 from 'exceljs'
test('add to tables',async()=>
{
    const book = await new text1.Workbook()
    await book.xlsx.readFile('testdata/test2.xlsx')
    const sheet = await book.addWorksheet('demo')
    
    const data = [[' ']]
    for(let i=0;i<sheet.rowCount;i++)
    {
        for(let j=0;j<sheet.columnCount;j++)
        {
            sheet!.getRow(i).getCell(j).value=data[i][j];
        }
    }
    await book.xlsx.writeFile('testdata/test2.xlsx')
})