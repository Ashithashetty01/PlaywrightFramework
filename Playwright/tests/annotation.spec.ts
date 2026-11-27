import {test} from '@playwright/test'
test.describe.only('describe',async()=>
{
    // console.log("Hi")
    test.only('test1',async({page})=>
    await page.goto("https://www.amazon.com/"))//execute only this
     console.log("Hi") //execute the printing stmt bcz it dont have await
    test('test2',async({page})=>
    await page.goto("https://www.flipkart.com/"))
}) 
// test.skip('demo1 ',async()=>
// {
//     console.log("Test1")
    
// })
// test.fixme('demo2 ',async()=>
// {
//     console.log("Test2")
    
// })
// test.skip('demo3 ',async()=>     //it will give the sikkped number in playwright report
// {
//     console.log("Test3")
    
// })
// test('demo4 ',async()=>
// {
//     console.log("Test4")   //it will only visible this test only not skipped
    
// })