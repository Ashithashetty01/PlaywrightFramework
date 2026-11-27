import { test } from "@playwright/test";
test('page details',async({page})=>
{
    await page.goto("https://www.makemytrip.com/flights/");
    await page.locator('//div[@class="flt_fsw_inputBox dates inactiveWidget "]').click()

    await page.waitForTimeout(1000)
    await page.locator('//span[@class="DayPicker-NavButton DayPicker-NavButton--next"]').click()
    await page.waitForTimeout(1000)
    await page.locator("//div[contains(@class,'DayPicker-Day') and contains(@aria-label,'Jan 24 2027')]").click();
    await page.waitForTimeout(3000)

})