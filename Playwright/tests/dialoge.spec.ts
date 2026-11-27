import {test} from '@playwright/test'
// test('frames ',async({browser})=>
// {
//     const context = await browser.newContext()
//     const page = await context.newPage()
//     await page.goto("https://testautomationpractice.blogspot.com/")
//     await page.getByText('Simple Alert').click()
//     await page.waitForTimeout(1000)
//     await page.getByText('Confirmation Alert').click()
//     await page.waitForTimeout(1000)
//     await page.getByText('Prompt Alert').click()
//     await page.waitForTimeout(1000)
// })
test('dialoge ',async({page})=>
{
    
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.getByRole('button',{name:'Simple Alert'}).click()
   
page.once('dialog',async(dialog)=>
{
   if(dialog.type()==='alert')       
{
    await dialog.accept()                 //ok
}
else if(dialog.type()==='confirm')
{
  await dialog.accept()                     //ok
  console.log(await dialog.message())
} else if(dialog.type()==='prompt'){
     await dialog.defaultValue()
    await dialog.accept("Ashitha")                     //take input
  console.log(await dialog.defaultValue())
}
})

     await page.getByRole('button',{name:'Confirmation Alert'}).click()
     page.once('dialog',async(dialog)=>
{
   if(dialog.type()==='alert')       
{
    await dialog.accept()                
}
else if(dialog.type()==='confirm')
{
  await dialog.accept()                    
  console.log(await dialog.message())
} else if(dialog.type()==='prompt'){
     await dialog.defaultValue()
    await dialog.accept("Ashitha")                    
  console.log(await dialog.defaultValue())
}
})
await page.getByRole('button',{name:'Prompt Alert'}).click()

  page.once('dialog',async(dialog)=>
{
   if(dialog.type()==='alert')       
{
    await dialog.accept()                 
}
else if(dialog.type()==='confirm')
{
  await dialog.accept()                     
  console.log(await dialog.message())
} else if(dialog.type()==='prompt'){
     await dialog.defaultValue()
    await dialog.accept("Ashitha")                     
  //console.log(await dialog.defaultValue())
  //console.log(await dialog.message())
  
}
})


console.log(await page.locator('#demo').textContent())

})
