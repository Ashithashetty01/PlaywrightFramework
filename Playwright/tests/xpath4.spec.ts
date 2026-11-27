import { test } from "@playwright/test";
test('page details',async({page})=>
{
    await page.goto("https://www.cricbuzz.com/");
    
   
    await page.locator('//a[text()="Live Scores"]').click()
    await page.waitForTimeout(1000)
    const scorecard = page.locator("//a[@title='Scorecard']");
    console.log(await scorecard.count());
    await scorecard.nth(0).click();
    await page.waitForTimeout(1000)
    await page.locator('//div[text()="IND (2nd Inn)"]').click()
    const player=await page.locator('//div[@class="flex flex-row min-w-0 items-center"]').nth(0)
    console.log(player)
    await player.nth(0).click();
})