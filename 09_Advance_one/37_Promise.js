// In this 4rth  promise is used in this 

const PromiseThree = new Promise(function(resolve,reject){
    setTimeout(function(){
      resolve({
        USerName : "Anurag Jha",
        RollNo :"23FE10ITE00233",
        Comapny:"Amazon"
      })
    },2000)
})

PromiseThree.then(function(data){
    console.log(data);
    console.log(data.Comapny);
    console.log(data.RollNo);
    console.log(data.USerName);
})

// Data is Printed in the Down There
// Data Consumption 



// Promise four is used in this 

const promiseFour = new Promise(function(resolve,reject){
    setTimeout(function(){
     let error = true;
     if(!error){
        resolve({
            userName : "Anurag jha",
            Roll_No : "23FE10ITE00233",
        });
     } else{
        reject("Error : SomeThing Went Wrong in the System")
     }

    },2000)
});


promiseFour.then()

// Then : is used in the js when promise Run sucessfully

// Catch : is used in the javaScript When Promise Get Rejected 
