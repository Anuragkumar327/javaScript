


const threePromise = new Promise(function(resolve,reject){
    setTimeout(function(){
    resolve({
        username:'Anurag Jha',
        Email : 'jhaanuragkumar05gmail.com',
        Adresss: 'Ashiyana Nagar patna',
    })
    },2000)
})

threePromise.then(function(data){
    console.log(data);
    console.log(data.Adresss);
    console.log(data.username);
    console.log(data.Email);
})

// -----------------------------------------------------------------

// SECOND EXAMPLE OF THIS 

const userPromise = new Promise((resolve,reject)=>{
    resolve({
        FullName : "Shyam",
        RollNo :23,
        BroCode: "dvjdnvj"
    });
});

userPromise.then((user)=>{
    console.log(user.FullName);
    console.log(user.RollNo);
    console.log(user.BroCode);
})

// Data is Transfered in this resolve and then is connected with each other 



// FOURTH PROMISE EXAMPLE OF THE VALUE 
// In this promise is used in this 




