import {test} from '@playwright/test'

test('authentication ',async({browser})=>
{
    const context = await browser.newContext()
    
    const page = await context.newPage()
    await page.goto("https://practice.expandtesting.com/login")
    await page.locator('#username').fill("practice")
    await page.locator('#password').fill("SuperSecretPassword!")
    await page.locator('#submit-login').click()
    await page.waitForTimeout(1000)
   
})