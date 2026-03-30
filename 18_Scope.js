// let  a = 10;
// const b = 20;
// var c = 30;


// if(true){
//     let a = 10;
//     const b = 20;
//     var c = 30
// }
 

// console.log(a);
// console.log(b);
// console.log(c);

// in this we are looking if else loop in the js 

let a = 10;
let b = 20;
if(a>b){
    console.log("A is greater");
} else{
    console.log("B is greater");
}

// Talking about the else if loop in the js 

let score = 72;
if(score>=90){
    console.log("Grade A");
} else if(score>=75){
    console.log("grade B");
} else if(score >=60){
    console.log("grade C");
} else{
    console.log("Fail");
}

// NOW USING THE FUNCTION 

function caluculateGrade(marks){
    if(marks>=90){
        return "A";
    } else if(marks>=80){
        return "B";
    } else if(marks>=70){
        return "c";
    } else {
        return "Fail";
    }
}

console.log(caluculateGrade(89));