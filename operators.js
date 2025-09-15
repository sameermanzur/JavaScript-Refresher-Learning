// Logical Operators with Non Booleans 
// ( AND, (&&) Returns true if Both Operands are true; 
console.log(true && true); 

// lets design a loan approval application, it should only return true if the customer has good credit score and high-income 

let GoodCreditScore = true;
let highIncome = false;
let eligibleForLoan = GoodCreditScore || highIncome;
console.log('Eligible', eligibleForLoan);//Eligible true

// Logical OR (|)
let eligibleForLoan2 = GoodCreditScore || highIncome; // true as long as one of the operand is true
console.log(eligibleForLoan2); 

// Not (!)
let applicationRefused = !eligibleForLoan;
console.log('Application Refused', applicationRefused); // Application Refused false


// Falsy (False) ---> These all treated as falsy in the Logical Operators 
// undefined 
// null
// 0 
// false
// ''
// Nan 

// Truthy- Anything not falsy is truthy 
// Evaluation stops when the operand is truthy for the first time;
false || 1 || 'time' // returns 1; and the evaluation stops // Short-circuiting 

// When to use this 
// lets say customer wants to choose specific colour for the shirt that they wanted 
let userColour = undefined; //falsy 
let defaultColour = 'red'; //truthy 
let currentColour = userColour || defaultColour; 
console.log(currentColour) // display red ; bcoz the default value is red.  
// JS evaluates from the first, usercolour is undefined which is falsy, the next operand is truthy so it returns red
// if no truthy than it returns the default value 

// BitWise Operators (theoretical)
// bit is 8 digits, 

// Precedence Operator 

let x = (2 + 5) * 3;
console.log(x);

// Complex expression - use paranthesis 

// let a = 10;
// let b = (x>5) && (y<5)

let a = 'Mark';
let b = 'Young';

let c = a; 
a=b;
b=c;

console.log(a);
console.log(b);
// 



