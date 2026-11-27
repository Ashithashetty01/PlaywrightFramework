wait for ---



Waits are used to make Playwright wait until a particular condition is satisfied before performing the next action.



1\. Types of waits

1\. Auto-waiting



Playwright automatically waits for an element to become actionable before performing actions like click and fill.

await page.locator('#login').click();





2\. Hard-coded wait



Waits for a fixed amount of time, whether the page is ready or not.

await page.waitForTimeout(3000);





3\. Explicit waits



We manually specify a condition that Playwright should wait for.



These include:

\- Element-based waits

\- Page-based waits

\- Event-based waits

\- Custom waits



2\. Element-based waits

Used to wait for a particular element or locator.



A. locator.waitFor()

await page.locator('#login').waitFor({

&#x20;   state: 'visible'

});





Possible states:

State	Meaning

attached	Element is present in DOM

detached	Element is removed from DOM

visible	Element is visible

hidden	Element is hidden or detached



B. expect().toBeVisible()

await expect(page.locator('#login')).toBeVisible();





Waits until the element becomes visible, up to the assertion timeout.

3\. Page-based waits

Used to wait for page navigation or loading conditions.



A. waitForLoadState()

await page.waitForLoadState('load');





Waits for the page load event.



Possible states:

\- load

\- domcontentloaded

\- networkidle

B. waitForURL()

await page.waitForURL('\*\*/inventory.html');





Waits until the page URL matches the specified pattern.



C. waitForFunction()

await page.waitForFunction(() => {

&#x20;   return document.title === 'Swag Labs';

});





Waits until a JavaScript condition becomes true.

4\. Event-based waits

Used when we expect an event to happen.



A. waitForEvent()



Example: waiting for a new tab.

const popupPromise = page.waitForEvent('popup');



await page.getByText('Open Window').click();



const popup = await popupPromise;





B. waitForRequest()



Waits for a network request.

const requestPromise = page.waitForRequest('\*\*/api/login');



await page.locator('#login').click();



const request = await requestPromise;





C. waitForResponse()



Waits for a network response.

const responsePromise = page.waitForResponse('\*\*/api/login');



await page.locator('#login').click();



const response = await responsePromise;





5\. Comparison table



Wait type	Method	                 Purpose

Auto-wait	click()	                Waits for actionability

Hard-coded	waitForTimeout()	Waits fixed time

Element-based	locator.waitFor()	Waits for element state

Assertion	toBeVisible()	        Waits for expected condition

Page-based	waitForLoadState()	Waits for page load state

Page-based	waitForURL()	        Waits for URL

Custom	        waitForFunction()	Waits for JS condition

Event-based	waitForEvent()	        Waits for event

Network-based	waitForResponse()	Waits for response



6\. Example using your SauceDemo project

await page.goto('https://www.saucedemo.com/');



await page.locator('#user-name').fill('standard\_user');



await page.locator('#password').fill('secret\_sauce');



await page.locator('#login-button').click();



await page.waitForURL('\*\*/inventory.html');



await expect(page.locator('.inventory\_list')).toBeVisible();





Here:

1\. Enter username and password.

2\. Click Login.

3\. Wait for inventory URL.

4\. Verify the inventory list is visible.

Important: Don't use waitForTimeout(3000) everywhere. It wastes execution time and can still fail if the application takes longer than three seconds.



###### 

###### **eventloop**--manager it checks the callback queue and push to call stack for execution and it create the gce (when means when we give the timeout and it happen async so until it wait other execution is completed and gec is removed)





for wait we have first callback it cause callbackhell to overcome this we have promises

###### **callbackhell** --pyramid

\[Code becomes difficult to read.

Debugging becomes difficult.

Maintaining the code becomes complicated.

Error handling becomes difficult.]

Promises reduce deeply nested callbacks and improve error handling.

However, chaining many .then() methods can still make code difficult to read.



**Async/await** is built on top of Promises



Promise chaining means connecting multiple .then() methods one after another to execute asynchronous operations in a particular order.



Instead of writing nested callbacks, we chain promises



promise ---- methods

promise.all()

promise.any()







Why do we use **await**?



Because browser operations such as navigation, clicking and filling may take time.



We use await so that the next statement waits for the asynchronous operation to complete before proceeding.

###### **download**



&#x20;**const dow =this.page.waitForEvent('download');**

&#x20;   **await this.page.locator('#generate-pdf-order').click()**

&#x20;   **const download= await dow**

&#x20;   **console.log(download.suggestedFilename())**



###### **setinputfiles()// to upload file for single**

for multiple files to upload ---setinputfiles(\['','',''])



##### **Frame**

A frame is an HTML document embedded inside another HTML document.



&#x20;Frames  web page inside another web page(html)

Why do we use frames?

We use frames to interact with elements that are present inside an iframe.



Normally, page.locator() searches the main page. To access elements inside an iframe, we use frame-related methods.

3\. How to handle frames in Playwright?

There are three important approaches.



Method 1: frameLocator()



Recommended for interacting with elements inside an iframe.



frame or iframe

call method frames



to switch to frame using page.frame(url)  or page.framelocator.locator() or page.framelocator().locator(txt address)   to swicthing to f1 to txt

&#x20; page.locator('frame address').contentframe()

&#x20; let frame1 =page.locator('frame address').contentframe() and frame1.locator()

&#x20; for nested frame f3.frame()and use any of the method

&#x20; switch to parent

&#x20; switch to child

wht is frame nd how u handle the frame



What is the difference between Frame and iFrame?

Frame	iFrame

Represents a browsing context.	HTML element used to embed another document.

Can be accessed using Playwright Frame API.	Can be identified using the HTML iframe element.

Refers to the actual frame context.	Refers to the embedded frame element.



Interview answer: An iframe is an HTML element that embeds another webpage, whereas a frame represents the browsing context of that embedded webpage.

4\. How do you handle Frames in Playwright?

We can handle frames using these methods:

1\. frameLocator()

2\. contentFrame()

3\. page.frame()

4\. page.frames()

Example:

const frame = page.frameLocator('#frame1');



await frame.locator('#username').fill('Ashitha');





5\. How do you move from Parent Frame to Child Frame?

We can use nested frameLocator() to access the child frame inside the parent frame.

const parent = page.frameLocator('#parentFrame');



await parent

&#x20;   .frameLocator('#childFrame')

&#x20;   .locator('#username')

&#x20;   .fill('Ashitha');





Explanation:

\- First, identify the parent frame.

\- Then identify the child frame inside it.

\- Finally, perform the required action.

6\. How do you move from Child Frame to Parent Frame?

We use the parentFrame() method.

const child = page.frame({ name: 'childFrame' });



const parent = child?.parentFrame();



await parent?.locator('#username').fill('Admin');





Explanation:



parentFrame() returns the parent frame of the current frame.

**7. How do you transfer control from one iframe to another?**

We can locate both iframes separately using frameLocator().



Example:

// First iframe

const f1 = page.frameLocator('iframe').nth(0);



const email = await f1

&#x20;   .getByText('Admin@gmail.com')

&#x20;   .textContent();



// Second iframe

const f2 = page.frameLocator('iframe').nth(1);



await f2.locator('#email').fill(email!.trim());





Explanation:

1\. Enter the first iframe.

2\. Read the required information.

3\. Locate the second iframe.

4\. Enter the retrieved information into the second iframe.

We don't need to manually switch back to the main page.

8\. What is the difference between frameLocator() and frame()?

This is a very important interview question.

frameLocator()	frame()

Returns a FrameLocator.	Returns a Frame object or null.

Used to locate elements inside a frame.	Used to access a particular frame.

Supports chaining locators.	Supports Frame API methods.

Automatically resolves the frame when used.	Identifies the frame using name or URL.



Example:

// frameLocator()

const f1 = page.frameLocator('#frame1');

await f1.locator('#username').fill('Admin');





// frame()

const f2 = page.frame({ name: 'loginFrame' });

await f2?.locator('#username').fill('Admin');





**9. What is contentFrame()?**

contentFrame() is used to get the FrameLocator associated with an iframe locator.



Example:

const frame = page.locator('iframe').contentFrame();



await frame.locator('#username').fill('Admin');





Remember:



contentFrame() converts an iframe locator into a FrameLocator, allowing us to interact with elements inside that iframe.

**10. What is the use of page.frames()?**

page.frames() is used to get all the frames available on a webpage.



It returns an array of Frame objects.



Example:

const allFrames = page.frames();



console.log(allFrames.length);



for (const frame of allFrames) {

&#x20;   console.log(frame.url());

}





Explanation:

\- page.frames() gets all frames.

\- length gives the total number of frames.

\- frame.url() displays the URL of each frame.



##### **Promise**

A Promise is an object that represents the eventual completion or failure of an asynchronous operation.



In simple words:



A Promise means I will give you the result in the future, either success or failure.

1\. Why do we use Promises?

JavaScript executes synchronous code line by line. But some operations take time, such as:

\- Fetching data from a server.

\- Reading files.

\- Calling APIs.

\- Waiting for a database response.

Promises help us handle these asynchronous operations without blocking the entire program.

2\. Three states of Promise

Pending



Initial state – operation is still running



Fulfilled

Resolved



Operation successful





Rejected

Failed



Operation unsuccessful









State	        Meaning

Pending 	Still waiting

Fulfilled	Successfully completed

Rejected	Operation failed



3\. How to create a Promise?

let promise = new Promise((resolve, reject) => {



&#x20;   let success = true;



&#x20;   if (success) {

&#x20;       resolve("Task completed");

&#x20;   }

&#x20;   else {

&#x20;       reject("Task failed");

&#x20;   }



});





Explanation:

\- new Promise() creates a Promise.

\- resolve() indicates success.

\- reject() indicates failure.

4\. How to handle a Promise?

We use .then(), .catch() and .finally().

promise

.then((result) => {

&#x20;   console.log(result);

})

.catch((error) => {

&#x20;   console.log(error);

})

.finally(() => {

&#x20;   console.log("Execution completed");

});





Method	        Purpose

then()	        Handles successful result

catch()   	Handles error

finally()	Executes whether success or failure



**5. What is Promise Chaining?**

Promise chaining means connecting multiple .then() methods to execute asynchronous operations one after another.

Promise.resolve(10)

.then((num) => {

&#x20;   console.log(num);

&#x20;   return num + 10;

})

.then((num) => {

&#x20;   console.log(num);

&#x20;   return num + 10;

})

.then((num) => {

&#x20;   console.log(num);

});





Output:

10

20

30





**6. What is Promise.all()?**

Promise.all() executes multiple Promises concurrently and waits until all of them are fulfilled.

const p1 = Promise.resolve("Task 1");

const p2 = Promise.resolve("Task 2");

const p3 = Promise.resolve("Task 3");



Promise.all(\[p1, p2, p3])

.then((result) => {

&#x20;   console.log(result);

});





Output:

\["Task 1", "Task 2", "Task 3"]





If even one Promise rejects, Promise.all() rejects.

**7. What is Promise.any()?**

Promise.any() returns the result of the first Promise that fulfills successfully.

const p1 = Promise.reject("Failed 1");

const p2 = Promise.resolve("Success 2");

const p3 = Promise.resolve("Success 3");



Promise.any(\[p1, p2, p3])

.then((result) => {

&#x20;   console.log(result);

});





Output:

Success 2





It ignores rejected Promises as long as at least one Promise fulfills.

**8. Difference between Promise.all() and Promise.any()**

Promise.all()	                        Promise.any()

Waits for all Promises to fulfill	Returns first fulfilled result

Rejects if any Promise rejects	        Rejects only if all Promises reject

Returns an array of results	        Returns one result

Used when all results are required	Used when any one successful result is enough



**9. What is async and await?**

async and await are used to write asynchronous code in a simpler and more readable way.

async function demo() {



&#x20;   let result = await Promise.resolve("Hello");



&#x20;   console.log(result);



}



demo();





\- async makes a function return a Promise.

\- await waits for a Promise to settle and gives its fulfilled value or throws its rejection reason.

**10. Evolution of asynchronous JavaScript**

Callbacks



Older approach





Promises



Improved asynchronous handling





Async / Await



Cleaner, easier-to-read syntax built on Promises





**11. Important Playwright connection**

You use Promises regularly in Playwright.



For example:

await page.goto('https://google.com');



await page.locator('#search').fill('Playwright');





Why await?



Because Playwright actions such as goto() and fill() return Promises. await waits for those operations to complete before continuing.



by promise chaining we can do sync



js is async or sync y it is

wt is callback()



#### **popup**

In Playwright, a Popup is a new tab or browser window that opens from the current webpage due to a user action,

such as clicking a button or link.



**What is a popup?**



A popup is a new browser page or window opened from the current page.



**Q2. Why do we use waitForEvent('popup')?**



To wait for and capture a newly opened page.



**Q3. What does it return?**



#### A Promise that resolves to a new Page object.



**Q4. Why should we write waitForEvent before clicking?**



To register the event listener before the click triggers the popup, avoiding a missed event.



notification and dialog notification







**dialog**

When a JavaScript alert, confirm or prompt dialog opens, it is a modal dialog.

A modal dialog blocks interaction with the webpage until it is handled.



Alert	dialog.accept()	Click OK

Confirm	dialog.accept()	Click OK

Confirm	dialog.dismiss() Click Cancel

Prompt	dialog.accept('Ashitha') Enter text and click OK

Any dialog	dialog.message() Read dialog message









**page.on()	                        page.once()**

Listens continuously	                Listens only once

Executes for every matching event	Executes for the first matching event

Listener remains registered	        Listener is automatically removed after execution



#### **Notification**

**What is a Notification?**

**A notification is a message displayed by a browser or operating system to inform the user about an event, update, or activity, even when the user is not actively viewing the website**



**Method/property	Purpose**

**Notification.requestPermission()	Requests permission**

**Notification.permission	                Checks permission**

**new Notification()	                Creates a browser notification**



const context = await browser.newContext({

&#x20;   permissions: \['notifications']

});

automatically grant notification permission to the browser context before opening the webpage.

1\. Why do we use it?

Normally, when a website wants to display a browser notification, the browser asks:





const permissionstatus = await page.evaluate(() => {

&#x20;   return Notification.requestPermission();

});



This code is used to request browser notification permission from the webpage using JavaScript's Notification API.

1\. page.evaluate()



Executes JavaScript code inside the browser page.



2\. Notification



A built-in browser JavaScript API used to work with browser notifications.



3\. Notification.requestPermission()



Requests permission from the browser to display notifications.



4\. await



Waits until the permission request is completed.



5\. permissionstatus



Stores the returned permission status.

What output will you get?

Output	Meaning

granted	Notification permission is allowed

denied	Notification permission is blocked

default	Permission has not been decided



Q: Why do we use page.evaluate() with Notification.requestPermission()?



We use page.evaluate() to execute the browser's Notification API inside the webpage and request permission to display browser notifications.







#### **Authentication**

**Authentication means verifying the identity of a user before allowing them to access an application.**



**const context = await browser.newContext({**

&#x20;       **httpCredentials:{**

&#x20;           **username:"admin",**

&#x20;           **password:"admin"**

&#x20;       **}**

&#x20;   **})**



#### **Annotation**

**Annotations are additional information that we provide to Playwright tests to control test execution or describe test conditions.**

**suite execution ---group all test in one** 



**Playwright has four commonly used annotations:**

**1. test.skip() -- Used to skip a test. Playwright will not execute that test.**

**2. test.only() -- Used to execute only the specified test and ignore other tests in the run.**

**3. test.fixme()**

**4. test.fail()**

##### 

##### **config**

**Configuration file structure**

**Your configuration has these main sections:**

**1. defineConfig()**

**2. testDir**

**3. Execution settings**

**4. Reporter**

**5. use settings**

**6. Projects**

**7. webServer**

**2. Line-by-line explanation**

**A. Import statement**

**import { defineConfig, devices } from '@playwright/test';**





**- defineConfig – Helps define Playwright configuration with TypeScript support and better editor suggestions.**

**- devices – Provides predefined browser and device configurations.**

**B. Test directory**

**testDir: './tests',**





**Specifies where your test files are located.**



**For example:**

**Project**

&#x20;**├── tests**

&#x20;**│    ├── login.spec.ts**

&#x20;**│    ├── notify.spec.ts**

&#x20;**│    └── frames.spec.ts**

&#x20;**└── playwright.config.ts**





**C. Parallel execution**

**fullyParallel: true,**





**Allows individual tests to execute in parallel, including tests within the same test file.**



**Why? To reduce execution time.**

**D. forbidOnly**

**forbidOnly: !!process.env.CI,**





**Prevents accidentally leaving test.only() in your code when running in CI.**

**- process.env.CI – Checks whether the CI environment variable is set.**

**- !! – Converts the value into a Boolean.**

**For example:**

**- CI is enabled → true**

**- CI is not enabled → false**

**E. Retries**

**retries: process.env.CI ? 2 : 1,**





**If a test fails:**

**- In CI → Playwright retries it up to 2 times.**

**- Locally → Playwright retries it up to 1 time.**

**Remember: Retries do not fix the actual defect. They only rerun failed tests.**

**F. Workers**

**workers: process.env.CI ? 1 : undefined,**





**Controls the number of parallel worker processes.**

**- CI → Only one worker.**

**- Local execution → Playwright chooses the default worker count.**

**G. Reporter**

**reporter: \[\['html', { open: 'always' }], \['list']],**





**A reporter displays test execution results.**



**You configured two reporters:**

**Reporter	Purpose**

**html	   Generates a graphical HTML report**

**list	   Displays test results in the terminal**



**open: 'always' means Playwright opens the HTML report after the test run, including when tests pass.**

**H. Expect timeout and test timeout**

**Your commented line:**

**// expect: { timeout: 3000 }, timeout: 20000**





**These are two different timeouts.**

**Setting	Purpose**

**expect.timeout	Maximum time for an auto-retrying assertion**

**timeout	Maximum execution time for an individual test**



**For example:**

**expect: {**

&#x20;   **timeout: 3000**

**},**

**timeout: 20000,**





**- Assertion waits up to 3 seconds.**

**- Individual test gets up to 20 seconds.**

**The default assertion timeout is 5 seconds, and the default test timeout is 30 seconds.**

**3. Understanding your use section**

**This is particularly important for automation interviews.**

**use: {**

&#x20;   **headless: false,**

&#x20;   **permissions: \['notifications'],**

&#x20;   **actionTimeout: 10000,**

&#x20;   **trace: 'on-first-retry',**

**},**





**Property	         Explanation**

**headless: false	         Opens the browser visibly**

**permissions	         Grants notification permission**

**actionTimeout: 10000	 Allows an individual action up to 10 seconds**

**trace	                 Records trace information on the first retry**



**Important: actionTimeout is different from the overall test timeout. It applies to actions such as click and fill, not the entire test.**

**What is trace?**

**Trace helps debug failed tests by providing execution details such as:**

**- Actions performed.**

**- Screenshots.**

**- DOM snapshots.**

**- Network activity.**

**on-first-retry means trace collection starts when the test is retried for the first time.**

**4. Projects**

**Your code:**

**projects: \[**

&#x20;   **{**

&#x20;       **name: 'chromium',**

&#x20;       **use: { ...devices\['Desktop Chrome'] },**

&#x20;   **},**

**],**





**A project allows us to execute tests with different browser or device configurations.**



**You have enabled Chromium with Desktop Chrome settings.**



**Chromium – Enabled**



**Active**



**Firefox – Commented out**



**Disabled**



**WebKit – Commented out**



**Disabled**





**You can enable Firefox by uncommenting its project configuration.**

**What is ...devices\['Desktop Chrome']?**

**The three dots are called the spread operator.**



**It copies the predefined Desktop Chrome device settings into the project's use configuration.**

**5. WebServer**

**Your commented section:**

**// webServer: {**

**//   command: 'npm run start',**

**//   url: 'http://localhost:3000',**

**//   reuseExistingServer: !process.env.CI,**

**// },**





**Used when you have your own application that needs to start before Playwright executes tests.**

**Property	Purpose**

**command	Command to start the application**

**url	                URL Playwright waits for**

**reuseExistingServer	Reuses an already-running server locally**



**For example, if your application runs on localhost:3000, Playwright can start it automatically.**



**6. Important interview questions from your config**

**Question	        Short answer**

**What is defineConfig()?	Defines Playwright configuration.**

**What is devices?	Provides predefined browser/device configurations.**

**What is fullyParallel?	Allows tests to run in parallel.**

**What is forbidOnly?	Prevents accidental test.only() in CI.**

**What is retries?	Reruns failed tests.**

**What is workers?	Controls parallel worker processes.**

**What is reporter?	Displays test execution results.**

**What is headless?	Controls browser visibility.**

**What is actionTimeout?	Maximum time allowed for an individual action.**

**What is trace?	        Captures debugging information.**

**What is projects?	Runs tests under different browser/device configurations.**

**What is webServer?	Starts the application before tests.**

##### 



##### **utilities**













