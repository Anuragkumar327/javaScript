// Destructure the object 

const course = {
    courseInstuctor:"js in hindi",
    price:"999",
    courseInstuctor:"Hitesh sir",
}

const{courseInstuctor} = course
console.log(courseInstuctor);

// course means kaha se extract r na hai
// courseInstructor mean ese extract kr na hai 
// console.log(courseInstructor) this is printed in this 


const Subject = {
    
    SubjectName : "RDBMS",
    Teacher : "Anju Yadav",
    Collage_Name : "manipal University Jaipur",
}

const{SubjectName : Subjectone} = Subject
console.log(Subjectone);

// SubjectName is changed to Subjectone 
// This is Called Destructuring










// SAME THING IS USED FOR THE REACT JS CALLED DESTRUCTURE OF REACT JS



// const navbar = (props.company) =>{

// }
// navbar(company = "hitesh")


// now Props is not used we use {} curly braces


// const navbar = ({company}) =>{

// }

// navbar(company = "hitesh")





