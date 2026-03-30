// // In this there is the exaple of primitive and non primitive type of the data is Shared in this 

// const array = ["Shaktiman","Hanuman","Eleven"];
// let obj = {
//     name:'Anurag',
//     Age:23
// }

// console.log(obj);

// // The code is compiled in this \\

// const Myfunction = function(){
//     console.log("Hello this Anurag jha I Am a Full Stack Web Developer");
// }

// console.log(Myfunction());

// Memory Allocation is used in this 

// Stack( primitive Data)  Heap (Non-premitive Data)


let myYoutubeName = "Anuragjhadotcom";
let anothernmae = myYoutubeName;
anothernmae = "aryanRaj";
console.log(myYoutubeName);
console.log(anothernmae);

// All these value go in the Stack (premitive Data) That is why



// Here data is changes in the original value Original data Changes in this    

// Heap( Non-premitive Data ) Chnage in the main Memory

let userOne = {
    email:"jhaanuragkumar05@gmail.com",
    upi:122345,
}

let usertwo = userOne

usertwo.email = "Madhav@gamil.com";
console.log(userOne);

