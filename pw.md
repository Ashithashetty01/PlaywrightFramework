wait for --- 



eventloop--manager it checks the callback queue and push to call stack for execution and it create the gce (when means when we give the timeout and it happen async so until it wait other execution is completed and gec is removed)





for wait we have first callback it cause callbackhell to overcome this we have promises

callbackhell --pyramid    

\[Code becomes difficult to read.

Debugging becomes difficult.

Maintaining the code becomes complicated.

Error handling becomes difficult.]

Promises reduce deeply nested callbacks and improve error handling.

However, chaining many .then() methods can still make code difficult to read.



Async/await is built on top of Promises



Promise chaining means connecting multiple .then() methods one after another to execute asynchronous operations in a particular order.



Instead of writing nested callbacks, we chain promises



promise ---- methods 

promise.all()

promise.any()







Why do we use await?



Because browser operations such as navigation, clicking and filling may take time.



We use await so that the next statement waits for the asynchronous operation to complete before proceeding.







setinputfiles()// to upload file for single

for multiple files to upload ---setinputfiles(\['','',''])



&#x20;Frames  web page inside another web page(html)



frame or iframe

call method frames



//to switch to frame using page.frame(url)  or page.framelocator.locator() or page.framelocator().locator(txt address)   to swicthing to f1 to txt

&#x20;   // page.locator('frame address').contentframe()

&#x20;   //let frame1 =page.locator('frame address').contentframe() and frame1.locator()

&#x20;   // for nested frame f3.frame()and use any of the method

&#x20;   //switch to parent 

&#x20;   //switch to child

wht is frame nd how u handle the frame







by promise chaining we can do sync 



js is async or sync y it is 

wt is callback()





notification and dialog notification  























































