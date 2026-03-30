const jsuser = {
    fullname:"Anurag",
    RollNo:233,
    Age:23,
    Location:"Jaipur",
    isLoggedIn:false,
    lastLoginDays:["Monday","Saturday"],
}

console.log(jsuser);

// Now Funvtion is used in this for greeting Perpose

jsuser.greeting = function(){
    console.log("Hello this is Anurag jha");
}
console.log(jsuser.greeting());// function callback


// (this) Keyword is used in this Down


jsuser.GreetingTwo = function(){
    console.log(`Hello EveryOne My name is ${this.fullname}\n and I am Living in germay My Age is ${this.Age}`);
  
}


console.log(jsuser.GreetingTwo());


// New thing is used in this for running in the browser 

const regularuser = {
  email: "Someone@gmail.com",
  fullName: {
    userName: {
      firstname: "Anuragjha",
      lastname: "jha",
    }
  }
};

console.log(regularuser.fullName.userName.lastname);

const obj1 = {1:"a",2:"b"}
const obj2 = {3:"a",4:"b"}
const obj3 = {5:"a",6:"b"}

const obj4 = {...obj1,...obj2,...obj3}
// use of the spread operator in this 

console.log(obj4);