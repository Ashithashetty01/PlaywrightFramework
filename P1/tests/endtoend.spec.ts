import {test} from '@playwright/test'
import medicare from '../pageobjectmodel/endtoend.page'
test('MediCare',async({page})=>
{
    let Medi = new medicare(page)

    await Medi.signIn()
    await Medi.doc()
    await page.waitForTimeout(1000)
    await Medi.adddoctor()
    await page.waitForTimeout(1000)
    await Medi.selectSpecialization()
    await page.waitForTimeout(1000)
    await Medi.selectdepartment()
    await page.waitForTimeout(1000)
    await Medi.selectAvailable()
    await page.waitForTimeout(1000)
    await Medi.selectstatus()
    await page.waitForTimeout(1000)
    await Medi.btn()
    await page.waitForTimeout(1000)
    await page.waitForTimeout(1000)
    await Medi.searchDoctor()
    await page.waitForTimeout(1000)
    await Medi.p1()
    await page.waitForTimeout(1000)
    await Medi.selectDoctor()
    await page.waitForTimeout(1000)
    await Medi.registrationstatus()
    
    await page.waitForTimeout(1000)
    await Medi.patientAdmit()
    await page.waitForTimeout(1000)
   
})