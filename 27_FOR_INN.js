

console.log("FOR IN loop is used in this ");

let car = {
    brand:"Tesla",
    model:"Model 3",
    year : 2023
};

for(let key in car){
    console.log(key, car[key]);
}

// ARRAY INDEX IS USED IN THIS 


let color = ["Red","Green","Blue"];
for(let index in color){
    console.log(index,color[index]);
}

// nested loop in the for in loop is used in this 

let student = {
    name:"Anurag",
    Marks:{
        maths:90,
        Science:85,
        english: 95
    }
};

for(let key in student){
    if(typeof student[key]=== "object"){
        for(let subkey in student[key]){
            console.log(subkey,student[key][subkey]);
        }
    } else{
        console.log(key,student[key]);
    }
}