const user = {
    userName :"Anurag jha",
    price :999,

    welcomeMessage: function(){
        console.log(`${this.userName}, Welcome to website`);
    }
}
user.welcomeMessage(); // Message is called

// userName is Changed in This 
// CHANGE IN THE CUREENT CONTEXT 

user.userName = "ARYAN";

user.welcomeMessage();
// the value is chnage in this

// With User welcomeMessage is called in this 

// +++++++++++++++++++++++++++++++++++++++

// ARROW FUNCTION WITH THIS KEYWORD 

const chai = function (){
    let userName = "Mohan Ranga";
    console.log(this.userName);

}

chai();  // undefined : output 

// Note: Arrow function mai this Keyword is not used

()=>{}  // Basic Syntax for This Keyword 

// this can be hold under a variable part also

 const addTwo = (num1 , num2)=>{
    return num1 + num2 ;
 }
 console.log(addTwo(3,4));

 // arrow function is Hold in variable called 
 // addTwo ()