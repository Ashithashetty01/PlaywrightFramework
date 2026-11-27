import {test} from '@playwright/test'
import excel from 'exceljs'
test('Excel data ', async () => {

    const book = new excel.Workbook();

    await book.xlsx.readFile('testdata/test1.xlsx');

    const sheet = book.getWorksheet('test2');

    // Multiple student records
    const data = [
        ['Ashitha', 'ashitha@gmail.com', 'Bng', 'Ckm'],
        ['Ram', 'ram@gmail.com', 'Mysore', 'Bng'],
        ['Sam', 'sam@gmail.com', 'Tumkur', 'Ckm']
    ];

    // Write data into multiple rows and columns
    for (let i = 0; i < data.length; i++) {

        for (let j = 0; j < data[i].length; j++) {

            sheet!.getRow(i + 1).getCell(j + 1).value = data[i][j];

        }
    }

    await book.xlsx.writeFile('testdata/test1.xlsx')
});