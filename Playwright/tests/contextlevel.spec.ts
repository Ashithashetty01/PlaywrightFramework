import {test} from '@playwright/test';
test('Context levels',async({context})=>
{
    const page = await context.newPage();
    await page.goto("https://www.amazon.com/")

    const page1= await context.newPage();
    await page1.goto("https://www.flipkart.com/")
//    await context.close();
   const page2 = await context.newPage()
   await page2.goto("https://www.zomato.com/")
   const contexts=context.pages()
   console.log(contexts.length)
})

