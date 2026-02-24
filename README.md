## Answers to Questions

### 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

getElementById() is used when I want to select a single element using its id. Since an id should be unique on a webpage, this method always returns only one element.

getElementsByClassName() is used when I want to select elements by their class name. Because multiple elements can have the same class, it returns a collection of elements.

querySelector() works with CSS selectors and returns the first matching element. querySelectorAll() also uses CSS selectors but returns all matching elements as a NodeList.

So simply:
- getElementById - one element by id
- getElementsByClassName - multiple elements by class
- querySelector - first matching element
- querySelectorAll - all matching elements


### 2. How do you create and insert a new element into the DOM?

To create a new element, I use document.createElement(). After creating it, I can add content using innerText or innerHTML. Then I insert it into the DOM using appendChild() or append().

Example:

const newDiv = document.createElement("div");
newDiv.innerText = "Hello World";
document.body.appendChild(newDiv);

This is how I dynamically create and add elements to a webpage.


### 3. What is Event Bubbling? And how does it work?

Event Bubbling is a process where an event starts from the target element and then moves upward to its parent elements.

For example, if I click a button inside a div, first the button’s click event runs, then the div’s event runs, and it can continue up to the body element.

So basically, the event travels from child to parent. This upward movement is called Event Bubbling.


### 4. What is Event Delegation in JavaScript? Why is it useful?

Event Delegation means adding an event listener to a parent element instead of adding it to multiple child elements.

Because of event bubbling, the parent can catch events from its child elements. This is useful because:
- I don’t need to add separate event listeners to each child.
- It improves performance.
- It also works for dynamically created elements.

So event delegation makes the code cleaner and more efficient.


### 5. What is the difference between preventDefault() and stopPropagation() methods?

preventDefault() is used to stop the browser’s default behavior. For example, when a form is submitted, the page reloads automatically. Using preventDefault() can stop that reload.

stopPropagation() is used to stop the event from moving up to parent elements. It prevents event bubbling.

In short:
- preventDefault() - stops default browser behavior
- stopPropagation() - stops the event from bubbling up