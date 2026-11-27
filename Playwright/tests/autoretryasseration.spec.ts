import {test,expect} from '@playwright/test'

test('asseration ',async({page})=>
{
    await page.goto("https://demoapps.qspiders.com/ui/checkbox?scenario=1&sublist=0")
    await expect(page).toHaveTitle("DemoApps | Qspiders | CheckBox")
   
    
})