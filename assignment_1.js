// Q1
let str = "123" ;
let result = Number(str) + 7 ;
console.log(result);

// Q2
let x = 0;

if (!x) {
  console.log("Invalid");
}

// Q3
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    continue; 
  }

  console.log(i);
}

// Q4
let numbers = [1, 2, 3, 4, 5];

let evenNumbers = numbers.filter(num => num % 2 === 0);

console.log(evenNumbers);

// Q5
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

let mergedArray = [...arr1, ...arr2];

console.log(mergedArray);

// Q6
let day = 2;

switch (day) {
  case 1:
    console.log("Sunday");
    break;
  case 2:
    console.log("Monday");
    break;
  case 3:
    console.log("Tuesday");
    break;
  case 4:
    console.log("Wednesday");
    break;
  case 5:
    console.log("Thursday");
    break;
  case 6:
    console.log("Friday");
    break;
  case 7:
    console.log("Saturday");
    break;
  default:
    console.log("Invalid day");
}

// Q7
let words = ["a", "ab", "abc"];

let lengths = words.map(word => word.length);

console.log(lengths);

// Q8
function checkDivisible(num) {
  if (num % 3 === 0 && num % 5 === 0) {
    return "Divisible by both";
  } else {
    return "Not divisible by both";
  }
}

console.log(checkDivisible(15));

// Q9
const square = (num) => {
  return num * num;
};

console.log(square(5));

// Q10
const person = { name: "John", age: 25 };

function getPersonInfo(person) {
  const { name, age } = person;

  return `${name} is ${age} years old`;
}

console.log(getPersonInfo(person));

// Q11
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3, 4, 5));

// Q12 
function getSuccess() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}

getSuccess().then(message => {
  console.log(message);
});

// Q13
function findLargest(numbers) {
  return Math.max(...numbers);
}

console.log(findLargest([1, 3, 7, 2, 4]));

// Q14
const person2 = { name: "John", age: 30 };

function getKeys(obj) {
  return Object.keys(obj);
}

console.log(getKeys(person2));

// Q15
function splitWords(sentence) {
  return sentence.split(" ");
}

console.log(splitWords("The quick brown fox"));



/* B: Part 2 Essay
  1) forEach()
              Simple and suitable when you want to perform an action for each element.
              `break` or `continue` cannot be used inside it.
              You use it when you want to execute a simple command on all elements.
              You do not need to stop the loop or skip elements.

  2) for...of
             You can use `break` to stop the loop.
You can use `continue` to skip an element.
It is suitable when you need greater control over the iteration.

_______________________________

2- Hoisting is a JavaScript behavior where variable and function declarations are processed before the code is executed.

console.log(x);

var x = 10;

outbut > undefined         ><>  بيترفع المتغير بس لكن قيمة المتغير مبتترفعش 
___________

The Temporal Dead Zone (TDZ) is a JavaScript concept that dictates the period from the beginning 
of a block scope until a variable declared with let or const is actually initialized. During this time,
 the variable exists in memory but is inaccessible
 
 console.log(age);

let age = 25;

outbut > ReferenceError: Cannot access 'age' before initialization
لان JavaScript تعرف أن age موجود بسبب hoisting.
بس مبتديلوش قيمة ابتدائية
________________________

3- == → Value comparison only (with type conversion)
   === → Value and type comparison (without conversion)
________________________

4- `try-catch` is a JavaScript technique for handling errors without the entire program stopping

It consists of two parts:

`try` → Contains the code that might cause an error
`catch` → Executes if an error occurs and receives information about the error

Why is this important for asynchronous operations?
In asynchronous operations—such as API requests, `fetch` calls, Promises, and `async/await`—an 
error may occur some time after the operation has started. Therefore, we need a way to handle such errors
______________________________

5- 1) Type Conversion (Explicit Conversion)
This means that you explicitly convert the type using conversion functions

let str = "12345";

let num = Number(str);

console.log(num);
console.log(typeof num);

2) Type Coercion (Implicit Conversion)
This means that JavaScript performs the conversion automatically during the execution of the operation

console.log("9" + 2);

*/


