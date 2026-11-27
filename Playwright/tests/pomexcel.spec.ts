import {test} from '@playwright/test'
import data from "exceljs"
import practice from '../pageobjectmodel/pomexcel.page'
 

test('Excel DDT Practice', async ({ page }) => {

    
    const workbook = new data.Workbook();
    await workbook.xlsx.readFile('testdata/pomexcel.xlsx')
    // const sheet = await workbook.getWorksheet('Sheet1');

    const sheet= await workbook.addWorksheet('Sheet2')
    const email = sheet!.getRow(1).getCell(1).text;
    const pwd = sheet!.getRow(1).getCell(2).text;
    const cfmpwd = sheet!.getRow(1).getCell(3).text;
    const fname = sheet!.getRow(2).getCell(1).text;
    const emailId = sheet!.getRow(2).getCell(2).text;
    const phone = sheet!.getRow(2).getCell(3).text;
    const loginpage = new practice(page);
    await loginpage.reg(email, pwd, cfmpwd);
    await loginpage.book(fname, emailId, phone);

});
