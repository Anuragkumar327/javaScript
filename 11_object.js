// singleton

Object.create // Constructor Method is used for making Object Note IT....

// inn this we are creating the object 

const Mysym = Symbol("Key1")

const jsuser = {
    fullname:"Anurag",
   "full name1":"Aryan Jha",
   [Mysym]:"myKey1",
    RollNo:233,
    Age:23,
    Location:"Jaipur",
    isLoggedIn:false,
    lastLoginDays:["Monday","Saturday"],
}

console.log(jsuser.Age);
console.log(jsuser["fullname"]);
console.log(jsuser[Mysym]);
console.log(typeof jsuser[Mysym]);

jsuser.RollNo = 234;
console.log(jsuser);  //   RollNo: 234,

// main Value change because this is the Heap part and it can directly to main Memory

Object.freeze(jsuser) // No Furthur Change in this

jsuser.Age = 24;
console.log(jsuser); // No Change We see in this 


// adding the function in the jsuser




