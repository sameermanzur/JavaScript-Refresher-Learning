// Types - Primitive, Value and Reference Types. 
// Primitive- String, Number, Null, Undefined 

// Sring Literal- data type representing text, or literal word of variable holding letters, numbers, symbols, words. 
let name1 = 'name';
//type of string is string 

// Number Literal 
let myNumber = 25; 
// type of number is number 

// Booloean Literal 
let isApproved = true;

// Undefined
let firstName1 = undefined; 
// undefined is type and value. Typeof undefined is undefined. 


let selectedColour = null;
// type of selected colour is object 

// Reference types- Objects, Arrays, Function 
//

// Objects- Properties. when dealing with multiple variables, than all can be combined using Objects.

/* Customers information {}---> Object literal; inside we pass Key-Value Pairs 
keys- properties 

*/
let customer1 = {
    name : 'Jason',
    age : 45,
    Company : 'SRC',
    Location : 'Sydney'
}; 

console.log(customer1); 

/*
To change poperties 
Dot-Notation -Using dot, easier and cleaner to use. 
Bracket Notation- variable name[pass the key for the property to change with the quotes];
*/

customer1.name = 'Curmi';
console.log(customer1.name);

customer1["age"]= 25; 
console.log(customer1.age);

// Arrays- list of objects (list of products in shopping cart) [Array literals] 
let myShoppingCart = [ 'milk', 'eggs', 'coffee'];
myShoppingCart[2]= 2; 
myShoppingCart[3]= 'salt'; 
// Since Dynamic;  the length of array and object can change
console.log(myShoppingCart); 

myShoppingCart[2] = 'sugar';
console.log(myShoppingCart[2].length);

// Functions- fundamental building block; 

function greet(name) { // name of the function params- name 
    console.log('Hello' + name ) // function declaration
} 
greet('John'); // argument 



// Performing a task 
// function with inputs - function will have Parameter( named variables/placeholders specify what kind of inputs required )
// Arguments- actual values that are passed into the function when called; concrete data that function will operate on assigned to the paaremters in the function 


function displayMessage (welcomeMessage) { // Parameter empty slot; name of the variable 
    console.log('Good Afternoon Everyone'+ ' ' +  welcomeMessage) 
} 
displayMessage('We are starting our presentation very soon'); // arguments 


// passing multiple parameters and assigning arguments 
// default value of variable is undefined 
// Template literals to keep the code clean and concise 
function displayMessage1( thankingMessage, sendOff){
    console.log('We thank everyone here' + ' ' +  thankingMessage + ' ' + sendOff )
}
displayMessage1('Thanks for attending our conference', 'Dinner is served shortly' );

// function is a set of statements; or returns value when called Console.log() is also a function Paranthesis 

// Calculating a Value 
function square(number){
    return number * number; 
}
let numner = square(2);
console.log(square(2)); 

// Operators
// Arithmetic Operators ( + , -, *, /, %, ** )

let x = 56;
let y = 60;

console.log(x+y);
console.log(x-y);
console.log(x * y);
console.log(x/y);
console.log(x%y);
console.log(x**y);

// Increment (++)
console.log(x ++);
console.log(x);

// Decrement(--)
console.log(--x);
console.log(x);

// Assignment Operators- Increment 

x = x + 5;
x =+5; 

x *=3; 

// Comparison Operators (greater than, lesser than, or equalto ); result is Boolean 

let a = 2; 
let b = 3;
// Relational 
console.log(a<b);
console.log(a>b);
console.log(b>1);
console.log(a >=b);
console.log(a <=5); 

// EQuality (===) strict type === value 
console.log(a===2); //true 
console.log(b!==3); // not equal to ; it prints false bcoz b=3; 


 console.log(a==='sameer'); // false 
 console.log(a===3); // false
 console.log('1'==1); //true bcoz lose equality accepts the value to be true 
 console.log('1'===1); //false; type and value must be equal for strict equality 

 // Ternary or conditional operators( great for implementation) compact nest/chain 
 // lets say a regular shopper spending 150 $ weekly is Diamond member, otherwise is a Gold member 

 let amount1 = 180;
 
//  let mebership = 150; 
 let type= amount1 > 150 ? 'platinum' :  'gold'; 
 console.log(type); // Platinum

 const membership = {
    platinum: 150,
    gold : 100,
    silver : 50,
 }

 const amounts = 200;

const membership1 = { amount: 150, amount1: 100, amount3: 50 };
const amount = 50;

const tier =
  amount >= membership.amount  ? 'Platinum' :
  amount >= membership.amount1 ? 'Gold'     :
  amount >= membership.amount3 ? 'Silver'   :
                                
console.log(tier);

// Logical Operators with Non Booleans 
// ( AND, (&&) Returns true if Both Operands are true; 
console.log(true && true); 

// lets design a loan approval application, it should only return true if the customer has good credit score and high-income 

let GoodCreditScore = true;
let highIncome = true;
let eligibleForLoan = GoodCreditScore && highIncome;
console.log(eligibleForLoan);

















