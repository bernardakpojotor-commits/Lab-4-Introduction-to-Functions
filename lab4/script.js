
// PART 1: Declaring and Invoking Functions


// Step 1: Declare a simple function with default parameter (bonus challenge)
function greet(name = "Guest") {
    // Returns greeting message with provided name or default "Guest"
    return `Hello, ${name}!`;
}

// Step 2: Invoke the function and log results
console.log(" PART 1: Greeting Function ");
console.log(greet("Alice"));    // With parameter
console.log(greet("Bob"));      // With another parameter
console.log(greet());           // Without parameter (uses default)



// PART 2: Working with Parameters and Returning Values


// Step 3: Create a function to add two numbers
function addNumbers(num1, num2) {
    // Return the sum of two numbers
    return num1 + num2;
}

console.log("\n PART 2: Add Numbers Function ");
console.log(`5 + 3 = ${addNumbers(5, 3)}`);
console.log(`10 + 20 = ${addNumbers(10, 20)}`);
console.log(`-5 + 8 = ${addNumbers(-5, 8)}`);



// PART 3: Function Scope (Local and Global)


// Step 4: Demonstrate local and global scope
console.log("\n PART 3: Scope Demonstration ");

// Global variable
let x = 10;
console.log(`Global x (before function): ${x}`);

function changeValue() {
    // Local variable with same name (creates new scope)
    let x = 25;
    console.log(`Local x (inside function): ${x}`);
}

changeValue();
console.log(`Global x (after function): ${x}`); // Still 10, unchanged

// Additional scope demonstration
let message = "Global message";

function demonstrateScope() {
    let message = "Local message";
    console.log(`Inside function: ${message}`);
}

demonstrateScope();
console.log(`Outside function: ${message}`);



// PART 4: Closures


console.log("\n PART 4: Closures ");

// Step 5: Create a function with closure
function outerFunction() {
    let count = 0;
    
    return function() {
        count++; // Update the local variable each time
        console.log(`Current count: ${count}`);
        return count;
    };
}

// Create counter instance
const counter = outerFunction();
console.log("Using counter closure:");
counter(); // 1
counter(); // 2
counter(); // 3

// Create another independent counter
const anotherCounter = outerFunction();
console.log("\nAnother independent counter:");
anotherCounter(); // 1 (starts from 0 again)
anotherCounter(); // 2



// BONUS CHALLENGES


console.log("\n BONUS CHALLENGES ");

// Bonus 1: Greet function with default greeting already implemented above
// Additional example with different default behavior
function greetWithCustomDefault(name = "Stranger", greeting = "Hi") {
    return `${greeting}, ${name}!`;
}

console.log(greetWithCustomDefault("Sarah")); // Hi, Sarah!
console.log(greetWithCustomDefault()); // Hi, Stranger!
console.log(greetWithCustomDefault("John", "Welcome")); // Welcome, John!

// Bonus 2: Another closure example - Multiplier factory
function createMultiplier(factor) {
    return function(number) {
        return number * factor;
    };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);
const quadruple = createMultiplier(4);

console.log(`Double 5: ${double(5)}`);      // 10
console.log(`Triple 5: ${triple(5)}`);      // 15
console.log(`Quadruple 5: ${quadruple(5)}`); // 20

// Bonus 3: Closure with private variable
function createBankAccount(initialBalance) {
    let balance = initialBalance;
    
    return {
        deposit: function(amount) {
            balance += amount;
            console.log(`Deposited $${amount}. New balance: $${balance}`);
            return balance;
        },
        withdraw: function(amount) {
            if (amount <= balance) {
                balance -= amount;
                console.log(`Withdrew $${amount}. New balance: $${balance}`);
                return balance;
            } else {
                console.log(`Insufficient funds! Current balance: $${balance}`);
                return balance;
            }
        },
        checkBalance: function() {
            console.log(`Current balance: $${balance}`);
            return balance;
        }
    };
}

const myAccount = createBankAccount(100);
myAccount.checkBalance();   // $100
myAccount.deposit(50);      // $150
myAccount.withdraw(30);     // $120
myAccount.withdraw(200);    // Insufficient funds



// ADDITIONAL FUNCTION PRACTICE


console.log("\n ADDITIONAL PRACTICE ");

// Function to calculate area of rectangle
function calculateArea(length, width) {
    return length * width;
}
console.log(`Area of 5x3 rectangle: ${calculateArea(5, 3)}`);

// Function with rest parameters
function sumAll(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}
console.log(`Sum of 1,2,3,4,5: ${sumAll(1, 2, 3, 4, 5)}`);

// Function as expression
const square = function(num) {
    return num * num;
};
console.log(`Square of 7: ${square(7)}`);

// Arrow function
const celsiusToFahrenheit = celsius => (celsius * 9/5) + 32;
console.log(`25°C = ${celsiusToFahrenheit(25)}°F`);

console.log("\n✅ All functions executed successfully!");