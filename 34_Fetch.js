
// Through this Async Await code is Written

// async function getData(){
//     setTimeout(function(){
// console.log("I am inside Set Time out block");
//     },3000)
// }

// getData();  // function is called

// let output = getData(); // async function Hamesha ek Promise return kr ta hai

// Both of the code are Correct


async function getData(){
   let response =  fetch('https://jsonplaceholder.typicode.com/todos/1')

   console.log(response)
}