let score = "33abc"
console.log(typeof(score));  // Number
console.log(typeof("score")); // String Formate




// Now data conversion in this 
let ValueInNumber = Number(score)
console.log(typeof(ValueInNumber));
console.log(ValueInNumber);   // NaN value come out through this 






console.log("Here we do Data Type Conversion");



let score1 = null
console.log(typeof(score1));

let valueOf = Number(score1)
console.log(typeof(valueOf));
console.log(valueOf);


/*

OUTPUT OF THE FOLLOWING CODE 

string
string
number
NaN
Here we do Data Type Conversion
object
number
0

"33abc"=> This is called NaN (Not A Number)

*/

let isLoggedIn = 1

let BooleanIsLoggedIn = Boolean(isLoggedIn)
console.log(BooleanIsLoggedIn);

// 1 mean Value is True 
// 0 mean Value is False 
