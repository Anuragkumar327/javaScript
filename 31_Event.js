// let btn1 = document.querySelector('#btn1');
// btn1.onclick = ()=>{
//     console.log("btn is clicke in this ");
// }

// const greet = ()=>{
//     console.log("Hello World");
// }
// greet()


// const add = (a,b)=>{
//    return a + b;
// }
// console.log(add(2,3)); this is the Example of the arrow function


// let div = document.querySelector("div")
// div.onmouseover = () =>{
//     console.log(" You are inside Div");
// };


// Event listner code is writen in this 

// btn1.addEventListener("click",(evt)=>{
//     console.log("Button HANDELAR 1 IS CLICKED ");
//     console.log(evt)// event object is also called
// })

// // SAME EVENT PE MULTIPLE EVENT KAM KR SAKTE HAI 

// btn1.addEventListener("click",()=>{
//     console.log("Button HNADELAR 2 IS CLICKED");
// });



btn1.addEventListener("click",(evt)=>{
    console.log("Button Handelar 1 is clicked in this");
    console.log(evt);
})

// THIS IS CALLED EVENT LISTNER 

btn1.addEventListener("click",(evt)=>{
    console.log("Button Handelar 2 is clicked in this");
    console.log(evt);
})


btn1.addEventListener("click",(evt)=>{
    console.log("Button Handelar 3 is clicked in this");
    console.log(evt);
})


btn1.addEventListener("click",(evt)=>{
    console.log("Button Handelar 4 is clicked in this");
    console.log(evt);
})


btn1.removeEventListner("click",()=>{
    console.log("Button Handelar 3 is clicked in this ");
})

// for removing Anykind of Event listner we put in the variable format 

const Handelar3 = () =>{
    console.log("Button  was clicke - handelar3");
}

btn1.removeEventListner("click",Handelar3)