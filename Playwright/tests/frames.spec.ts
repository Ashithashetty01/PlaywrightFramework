import { test, Page } from '@playwright/test';

test('event', async ({ browser }) => {

    const context = await browser.newContext();
    const page: Page = await context.newPage();

    await page.goto('https://ui.vision/demo/webtest/frames/');
   const f1= await page.frameLocator('//frame[@src="frame_1.html"]').locator('//input[@name="mytext1"]')
   await f1.fill("Hello Ash")

   const f2 = page.locator('//frame[@src="frame_2.html"]').contentFrame();
   await f2.locator('//input[@name="mytext2"]').fill('Welcome');
   const f3 = await page.locator('//frame[@src="frame_3.html"]').contentFrame()
   const child = f3.locator('iframe').contentFrame();
   await child.locator('#i9').click();
   await child.locator('#i21').click()
   await child.getByRole('button',{name:"Next"}).click()
   await child.getByRole('textbox',{name:"Enter a short text"}).fill("Hello welcom to coffee grove resort")
   await page.waitForTimeout(1000)
   await child.getByRole('textbox',{name:"Enter a long answer"}).fill("Hello welcom to coffee grove resort and also welcome to home stay")
   await page.waitForTimeout(1000)
   await child.getByRole('button',{name:'Submit'}).click()
   const f4 = await page.frameLocator('//frame[@src="frame_4.html"]').locator('//input[@name="mytext4"]')
   await f4.fill("Good evening")

});





// const f =page.frames()
    // console.log(f.length)
    //to switch to frame using page.frame(url)  or page.framelocator.locator() or page.framelocator().locator(txt address)   to swicthing to f1 to txt
    // page.locator('frame address').contentframe()
    //let frame1 =page.locator('frame address').contentframe() and frame1.locator()
    // for nested frame f3.frame()and use any of the method
    //switch to parent 
    //switch to child

// const child = page.frame({ name: 'childFrame' });

// const parent = child?.parentFrame();

// await parent?.locator('#parentUsername').fill('Admin');

// await page
//     .frameLocator('#parentFrame')
//     .frameLocator('#childFrame')
//     .locator('#username')
//     .fill('Ashitha');