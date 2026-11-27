import {test} from '@playwright/test'
import data from exceljs
import practice from '../pageobjectmodel/pomexcel.page'
 test('practice',async({page})=>
{
    let loginpage= new practice(page)
    await page.goto('https://eventhub.rahulshettyacademy.com/register')
    await loginpage.reg()
    await loginpage.book()
})



import practice from '../pageobjectmodel/pomexcel.page';

test('Excel DDT Practice', async ({ page }) => {

    // Create workbook object
    const workbook = new ExcelJS.Workbook();

    // Read Excel file
    await workbook.xlsx.readFile(
        path.resolve('excel/data.xlsx')
    );

    // Access worksheet
    const sheet = workbook.getWorksheet('Sheet1');

    if (!sheet) {
        throw new Error('Sheet1 not found');
    }

    // Parse registration data from row 1
    const email = sheet.getRow(1).getCell(1).text;
    const pwd = sheet.getRow(1).getCell(2).text;
    const cfmpwd = sheet.getRow(1).getCell(3).text;

    // Parse booking data from row 2
    const fname = sheet.getRow(2).getCell(1).text;
    const emailId = sheet.getRow(2).getCell(2).text;
    const phone = sheet.getRow(2).getCell(3).text;

    // Create POM object
    const loginpage = new practice(page);

    // Call methods with Excel data
    await loginpage.reg(email, pwd, cfmpwd);
    await loginpage.book(fname, emailId, phone);

});
