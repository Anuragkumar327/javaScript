const user = {
    name : "Anurag Jha",
    age : 21,
    greet: function(){
        console.log(this.name);
    }
};

user.greet();

// NESTED SCOOPE USE 

function one (){
    const username = "Anurag Jha";

    function two(){
        const website = "Youtube"
        console.log(username);
    }
   // console.log(website);

    two()

}

one()

// HERE TWO() IS THE CHILD NODE AND ONE() IS THE PARENT AND TWO() CAN ACCES THE ONE() AND BECAUSE CHILD NODE 




// THIS KEYWORD USE 


const Student = {
    name:"Anurag jha",
    course :"B.tech",

    details(){
        console.log(this.name + "student" + this.course);
    }
};

Student.details()


// ANOTHER EXAMPLE OF THIS KEYWORD

const user1 = {
    name:"Anurag Jha",
    greet(){
        console.log(this.name);
    }
};

const user2 = {
    name:"Rahul",
    greet(){
        console.log(this.name);
    }
};

user1.greet()
user2.greet()


// ARROW AND THIS KEY WORD USE 
const use = {
    name: "Anurag jha",
    greet(){
        const ShowName = ()=>{
            console.log(this.name);
        };
        ShowName();
    }
};

user.greet()