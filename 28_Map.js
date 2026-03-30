

// MAP ARE THE KEY VALUE PAIR OF THE VALUE 

// const { useEffect } = require("react");

// A MAP CAN BE ANY TYPE (STRING , NUMBER , OBJECT , FUNCTION)

// MAINTAIN THE INSERTION ORRDER OF THE KEY 

// CREATING THE MAP
 

// MAP -- this store the key value pair 

// map -- this is the array methord that is used for 
// transform the one elemnt of the array and return new array


// MAP use

let userMap = new Map();

userMap.set("Name","Anurag");
userMap.set("Age","21");
userMap.set(1,"ID");

console.log(userMap.get("Name"));
console.log(userMap.get("Age"));

console.log(userMap.size);




console.log("Another kind of (map) is used down");

// THERE IS ANOTHER KIND is--- map()




let number = [1,2,3,4,5]
let square = number.map(num=>num*num);
console.log(square);