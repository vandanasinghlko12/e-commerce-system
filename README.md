## Author

Vandana Singh

## How to run the project

Follow these steps to set up and run the e-commerce-system project locally.

## Prerequisites

Make sure you have the following installed:

- Node.js
- npm(included with Node.js)
- Visual Studio Code

## Installation and Setup

- Clone the repository
  : git clone <https://github.com/vandanasinghlko12/e-commerce-system.git>
- Navigate to the project folder
  : cd e-commerce-system
- Install project dependencies
  : npm install
- Compile TypeScript files
  : npx tsc
- This compiles the TypeScript files into JavaScript files in the dist folder.
- Run the application
  : node dist/main.js
- View the output
  The application output will be displayed in the terminal.

  # Reflection Questions

  ## How you implemented TypeScript features and OOP principles

* I used TypeScript to make my e-commerce application more structured, readable, and maintainable. I implemented classes and objects to represent product information and used constructors to initialize product properties such as ID, title, description, category, price, and discount percentage.

* I used TypeScript type annotations to define parameter types and return types, helping ensure that functions receive and return the expected data. I also used modules and imports/exports to organize my code into separate files, such as models, services, and utility functions.

* For OOP principles, I created a Product class to encapsulate product data and related methods, such as displaying product details and calculating discounted prices. I separated discount and tax calculations into reusable utility functions.

* I also used async/await to fetch product data from an API and implemented custom error handling with NetworkError to handle network-related issues.

* Overall, these features helped me write organized, reusable, and type-safe code.

## The challenges you encountered and how you overcame them.

- One of the main challenges I encountered was working with asynchronous API calls and understanding how to handle the data returned from the API. Initially, I had difficulty understanding how to use async/await and access the product information correctly.

- Another challenge was understanding how to organize my TypeScript code into separate modules and properly import and export classes and functions. I overcame this by practicing module imports and understanding how each file connects to the main application.

- I also faced challenges with calculating discounts and taxes accurately. I worked through the calculations step by step and separated them into reusable utility functions.

- Additionally, implementing custom error handling helped me understand how to identify and handle different types of errors, especially network-related errors.

- Overall, I overcame these challenges by breaking problems into smaller steps, reviewing my code, testing different scenarios, and practicing the concepts. These challenges helped me improve my problem-solving skills and gain more confidence working with TypeScript and OOP principles.

## How you handled asynchronous operations and error management.

- In my e-commerce project, I used async/await to handle asynchronous operations when fetching product data from the DummyJSON API. I created an asynchronous getProduct() function using the fetch() method to send a request to the API and retrieve product information.

- I used await to wait for the API response before processing the data. I also checked the response using response.ok to make sure the request was successful. Once I received a successful response, I converted it into JSON using response.json() and returned the product data.

- For error management, I used try-catch blocks to handle potential errors during API requests. I also created custom error classes, such as NetworkError, to identify network-related issues and make error handling more meaningful.

- In my main function, I used another try-catch block when calling getProduct(). This allowed me to handle errors while fetching and processing product information. I used the instanceof operator to check whether the caught error was an instance of NetworkError. Based on the error type, I displayed an appropriate message. For other errors, I included a separate message to identify unexpected issues.

- I also learned the importance of handling errors at different levels instead of allowing them to go unnoticed. Using these techniques helped me understand how asynchronous operations work and how errors can be managed in a structured way.

- Overall, implementing async/await, custom error classes, and try-catch blocks improved my understanding of API integration and error management. It also helped me write cleaner, more organized, and more reliable TypeScript code.
