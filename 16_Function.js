//  FUNCTION IS USED IN THIS 

// console.log("A");
// console.log("N");
// console.log("U");
// console.log("R");
// console.log("A");
// console.log("G");


// function SayMyName (){  // SayMyName is the function name

// console.log("A");
// console.log("N");
// console.log("U");
// console.log("R");
// console.log("A");
// console.log("G");

// }

// console.log(SayMyName());  // function is called in this 

// Function is return in this 


// function AddTwoNumber (number1,number2){
//    console.log(number1+number2);
// }


// AddTwoNumber(4,4);


function AddTwoNumber (number1,number2){
    let result = number1 + number2;
    return result;
}

const result = AddTwoNumber(4,6)

//console.log("Result : ",result);
// return value is printed in this in a variable format





// Another methord For Printing the function

function loginUserMessage (userName){
        return `${userName} just logged in `
}

//console.log(loginUserMessage("Anurag jha"));

// return vlaue is printed in this not in the variable format 



function loginUsertwo (userName){
    if(userName === undefined){
        console.log("Please enter a userName");
        return 
    }
    return `${userName} just logged in `
}

//console.log(loginUsertwo());


// function that is used for the shopping cart fo adding the number of product 



