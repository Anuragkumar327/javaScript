// BASIC FUNCTION FOR THE ARROW FUNCTION 

function add(a,b) {
    return a + b ;
}



const add = (a,b) => {
    return a+b;
};

// Another exaple of this 

const user = {
    name : "Anurag",
    greet: function(){
        const inner = ()=>{
            console.log(this.name);
        };
        inner();
    }
};

user.greet() 

