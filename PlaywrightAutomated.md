-Open soruce platform developed by Microsoft.
- Developed 


Pros   
- It supports multi-tab, multi-user, and iframe
- Supports different types of testing such as end-to-end ,functional and API testing .
- Generate an HTML report to view the results of the test run in the broswer.
- Auto-waiting of elements
- GUI interface
- Attachments fro test runs

Cons
- Does not support Microsoft Edge or Earlier JE11
- Uses a desktop broswer instead of a real device to emulate a mobile device.
- confusing communication
- Smaller community


Annotations
- test.beforeAll
- test.beforeEach
- test.describe 
- test
- test.skip
- test.fall
- test.only
- test.slow
- test.afterEach
- test.AfterAll

Assertions
- Includes test assertions in the form of expect function.
- It helps to check Result.

Assertions Contd..
- Auto-retry assertions
- Non-retrying assertions
- Negating matchers
- Soft assertions
- Custom expect message 
- expect.configure
- expect.poll
- expect.toPass

Locationg web elements>X path
- XPath is a technique that allows you to navigate the structure of a webpage's HTML.
- Using XPath helps find elements that are not found by locators such as ID, class or name.
- Types of XPath 
    Absolute Xpath
       - Absolute XPath is the direct way to find the element.
       - It begins with the single forward slash(/).
       - Select the element from the root node.
       
    Realtive XPath
       - Path inside from the middle of the HTML DOM structure.
       - It starts with the double forward slash(/).
       - It can search the element anywhere at the webpage.
       - Syntax: //tagname[@attribute="Attribute value"]