const promiseOne = new Promise(function(resolve,reject){
    setTimeout(function(){
        console.log('Async Task is Completed');
        resolve()
    },2000)
})

promiseOne.then(function(){
    console.log("Promise Consumed");
})

// Code is stored in the variable in this 

// Output :

// Async Task is Completed
// Promise Consumed

// both of the thing is printed in this 



new Promise(function(resolve,reject){
    setTimeout(function(){
        console.log("Here Async 2 is used");
        resolve()
    },2000)
}).then(function(){
    console.log(" Async 2 is resolve in this ");
})

// both of the  Code is Combined in this 