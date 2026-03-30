const promiseFive = new Promise(function(resolve,reject){
    setTimeout(function(){
    let error = true
    if(!error){
        resolve({username:"Anurag jha",password :"123"})
    }else{
        reject('Error : Something went Wrong in the System')
    }
    },2000)
})

async function consumepromisefive(){
const response =   await promiseFive
console.log(response);
}

consumepromisefive()