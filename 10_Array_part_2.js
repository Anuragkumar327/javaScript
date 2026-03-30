const Marvel = ["Thor","Tony","Banner"];

const Dc_Hero = ["AntMan","Flash","IronFeast"];

// Marvel.push(Dc_Hero) 
// This return the Array in side the Array

// const AllHeroes = Marvel.concat(Dc_Hero);
// console.log(AllHeroes);

// all the value in one frame 


// Spread Operator 

const All_new_Heros = [...Marvel,...Dc_Hero]

console.log(All_new_Heros);

// ekk ekk array indvisual ho jata hai

const anotherArray = [1,2,3,[4,5,6],7,[6,7,[4,5]]]

const real_another_aary = anotherArray.flat(Infinity)

console.log(real_another_aary); 


console.log(Array.isArray("Anurag"));
// False value come in this 

console.log(Array.from("Anurag")); 
// what ever value we give this convert into array format  #from is used in this 

console.log(Array.from({name:"Anurag"})); // Keys ka Array is created in this  

// Converting all the value in the array Formate

let Score1 = 100;
let Score2 = 200;
let Score3 = 300;

console.log(Array.of(Score1,Score2,Score3)); 