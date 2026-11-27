
import {test} from '@playwright/test'

test('Promiseall',async({browser})=>
{
    const context= await browser.newContext()
    const page= await context.newPage();
    await page.goto("https://demoapps.qspiders.com/ui/browser/newTab?sublist=1")
    const [c2]= await Promise.all([
page.waitForEvent('popup'),
page.getByRole('button').first().click()  
])
console.log(await c2.url())   
})
















// const page1= await context.newPage();
// const page2= await context.newPage();
// const [c1]=await Promise.all([page.goto("https://demoapps.qspiders.com/ui/browser/newTab?sublist=1"),
//     page1.goto("https://demoapps.qspiders.com/ui/browser/product/1"),
//     page2.goto("https://demoapps.qspiders.com/ui/browser/product/2")
    
//     ])
    //   console.log(page.url())
    //   console.log(page1.url())
    //   console.log(page2.url())







