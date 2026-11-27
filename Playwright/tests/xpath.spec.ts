import { test } from "@playwright/test";
test('page details',async({page})=>
{
    await page.goto("https://www.flipkart.com/");
    await page.locator('//input[contains(@class,"nw1UBF v1zwn26")]').fill("mobiles")
    const checkbox = page.locator('//div[contains(@class,"_6odwB UHMz4K")]')
    await page.locator('//div[contains(@class,"buvtMR")]')
    
})