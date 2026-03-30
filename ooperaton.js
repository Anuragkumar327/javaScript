// prefix and post fix these are not so much important 

// comparision between the operator between them 

/*

THERE ARE MULTIPLE COMPARISION OPERATOR BETWEEN THEM 

== EQUAL TO OPERATOR 
=== STRICT EQUAL TO OPERATOR 
!= NOT EQUALL TO 
!== STRICTLY NOT EQAULL TO 
> GRATER THAN SIGN 
< SAMLLER THAN SIGN
>= GREATER AND EQUALL TO SING 
<= SMALLER AND EQUALL TO SIGN 




 primitive and non primitve  data type 

 primitve data are :

 1 Number 
 2 string 
 3 Boolean
 4 Undefined 
 5 Null
 6 Bright 
 7 Symbol
 8 Big Int 

 theae are call by value reference of the data is shared in this Changes Happen IN THE COPY PART


 non primitve dat type 
 
 THESE ARE REFERNCE TYPE

 1 Object 

 2 Array

 3 Function


*/

let age = 34
let price = 99.90
console.log(age);
console.log(price);

// THIS IS THE NUMBER TYPE 

let name = "Anurag";
let lastName = "Jha";
console.log(name);
console.log(lastName);
// THIS IS STRING TYPE 



let isLoggedIn1 = true
let hasproblem = false;

console.log(isLoggedIn1);
console.log(hasproblem);

// THIS IS THE PROBLEM OF THE BOOLEAN CODE 


let result;
console.log(result);
// THIS IS UNDEFINNED IN THIS 

// uing the Symbol 
let id1 = symobol("id");
let id2 = symobol("id");
console.log(id1===id2); // Flase Vlaue come Throgh this 
 

// NOW CREATING THE NON PRIMITIVE KIND OF DATA TYPE IS 

let person = {
    name:"Anurag",
    age:22,
    isStudent : true
};

console.log(person);
console.log(person.age);
console.log(person.name);


/// NOW WE ARE GOING TO MAKE ARRAY PART

let number = [100,203,403,500];
console.log(number[0]);
console.log(number.length);


// FUNCTION IS STORED IN THE VARIABLE FORMAT


// const myfunction= function(){
//     console.log("Hello this is anyrag jha and i am am a full stack web devvelpoer and i am doing good in my life");
// }

// myfunction()  // FUNCTION CALLL HAPPEN IN THIS 

// // Output of this value 

// // Hello this is anyrag jha and i am am a full stack web devvelpoer and i am doing good in my life

let myFunction = function(){
    console.log("Hello This is anurag jha qorking as a free Lancer ");
}

console.log(myFunction);