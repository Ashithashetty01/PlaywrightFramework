import { test } from "@playwright/test";
test('page details',async({page})=>
{
    await page.goto("https://www.amazon.in/");
    await page.locator('//input[@name="field-keywords"]').fill("samsung")

    await page.waitForTimeout(1000)
    await page.locator('//input[@id="nav-search-submit-button"]').click()
    await page.waitForTimeout(1000)
await page.getByText("8 to 9.9 GB").click()
await page.waitForTimeout(1000)
const thirdImage = page.locator(
        "(//div[@data-component-type='s-search-result']//img)[3]")
        await thirdImage.click();
        await page.waitForTimeout(1000)
const a1=await page.locator('//span[@id="productTitle"]').textContent()
await page.waitForTimeout(3000)
console.log(a1)
const a2 = await page.locator('//span[@id="apex-pricetopay-accessibility-label"]').textContent();
await page.waitForTimeout(3000)
console.log(a2)
})