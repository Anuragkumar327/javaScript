// Immediate Invoked Function Expression (IIFE)

// immidiate function calling is done in this 


// () eske under sare value is present hota hai then call hoga 

function chai (){
    console.log("Hello ji kise ho");
}

chai(); // normal function calling is done in this 






// IIFE KE LIYE 

(function pani(){
    console.log("Namaste jii");
})

(); // pani ke jagah () ese se kamm chal jata hai

// ; this is always used for letting them stop 

(function aurCode(){
    console.log(`DB CONNECTED TWO`);
}) ();


// first code end hone ke baad ; is used in this 


(()=>{
    console.log(`Without the arrow function it is connected `);
})
(); 

// without the arrow function it is called in the value 

((name)=>{
    console.log(`D is connected TWO ${name}`);
}) ("Backend part")