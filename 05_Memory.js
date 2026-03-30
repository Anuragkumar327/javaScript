 // Memory Allocation is Done in this 
 // Stack And Heap memory Allocation 

 // Stack(Premitive Data) | Heap(Non-premitive Data)


let YoutubeName = "AnuragJha";

let anotherName = YoutubeName;

anotherName = "ChaiAurCode"

console.log(YoutubeName);

console.log(anotherName);


console.log("Non-premitive Data Type is printed");



// Chage happen in the Main Memory 

// Through Heap Memory


let userOne = {
    email: "Jhaanuragkumar05@gmail.com",
    upi : 123,
}

let userTwo = userOne  

userTwo.email = "Madhav@gmail.com";

console.log(userOne);
console.log(userTwo);

//Non-premitive Data Type is printed
// { email: 'Madhav@gmail.com', upi: 123 }
// { email: 'Madhav@gmail.com', upi: 123 }

