const score = 400
console.log(score);

const balance = new Number(100)
console.log(balance);

console.log(balance.toString().length.valueOf());

console.log(balance.toFixed(3));
//This give us the last value of the Decimal point 
// [OUTPUT]
// 400
// [Number: 100]
// 3
// 100.000

const OtherNumber = 23.8966
console.log(OtherNumber.toPrecision(3));
// 23.9

console.log("I need the Basic Diffrence Between Them");

const NumberTwo = 123.9879
console.log(NumberTwo.toPrecision(3));

// 124 ( ROUND OFF VALUE COME IN THIS ) 

const hundred = 1000000
console.log(hundred.toLocaleString('en-IN'));

// THIS CONVERT THIS INTO  INDIAN VALUE 

// +++++++++++++++++++++

// Number Min or Max Value Representaion :---

// Number
// ƒ Number() { [native code] }

// Number.MAX_VALUE
// 1.7976931348623157e+308

// Number.MIN_VALUE
// 5e-324


// +++++++++++++++++++++++++++++++++++++++++++++++

// Math part start from Here 

console.log(Math); 
console.log(Math.abs(-4)); //-4 convert into +4 only this change

console.log(Math.round(4.7));  // Round off Vlaue come in his 

// Choosing the Top Value then 

console.log(Math.ceil(4.2));// Top Vlaue come in this -> 5

console.log(Math.floor(4.7));// down Value come in this -> 4 only

console.log(Math.sqrt(25));  // This Give the Power Value in this 25

console.log(Math.max(3,4,5,6,7)); // return the max value

console.log(Math.min(5,6,7,4,3,5,6,4)); //return the minimum value 

console.log(Math.random()); // always between 0 and 1