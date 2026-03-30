
// CREATING THE PROMISES 

// const promiseone = new Promise()

// let promise  = new Promise((resolve,reject)=>{
//     resolve("Done")
// });
// promise.then(msg=>console.log(msg))

// Done is printed in this 


let promise = new Promise((resolve) => {
  setTimeout(() => {
    resolve("Task finished!");
  }, 2000);
});

Promise.then(result =>{
    console.log(result);
});