// object Singleton
// Object Literal
// Both Thing are used in this 


// const tinderuser = new Object()
// console.log(tinderuser); 

// singleton user


// const user = {

// }

// NON-SingleTon user

// ++++++++++++++++++++++++++++++++++++++++++

const tinderuser = {}

tinderuser.id = "123aabc",
tinderuser.Name = "Anurag jha",
tinderuser.isLoggedIn = false

// console.log(tinderuser);

// object ke ander Object is placed in this 

const regularUser = {
    email:"jhaanuragkumar05@gmail.com",
    fullName:{
          userFullName:{
            FirstName:"Anurag",
            LastName:"Jha",

            fullAdress:{
                primaryAdress:"Jaipur",
                collageNmae:"Manipal University Jaipur",
                city_Name :"Bagru",

                permanentadress:{
                    permanentadressOne:"Jagdeo Ashiyana Appartment",
                    Pinecode:800025,

                    VillageAddress:{
                        villageName:"Madhubani Jila",
                    }
                }
            }
          }
         
    }
}

// fullname ? this is used for this weather the value is present or not used in used in the node js or react js 

// assign operator used in this 

console.log(regularUser.fullName.userFullName.fullAdress.permanentadress.VillageAddress.villageName);

// IMPORTANT 

// THIS IS CALLED NESTING PART IN THE OBJECT AND WE ARE ACCESSING THE CHILD PART ONCE IF ONE CHILD IS ALREADY ACCESS THEN YOU CANT ACCESS OTHER CHILD IN THE SUB NODE PART 





const obj1 = {1:"a" , 2: "b"}
const obj2 = {3:"a" , 4: "c"}

const obj3 = Object.assign({},obj1,obj2)

console.log(obj3);

// { '1': 'a', '2': 'b', '3': 'a', '4': 'c' }

// Most easy way to do with Spread operator 

console.log("Spread Operator use : ");

const obj4 = {...obj1,...obj2}

console.log(obj4);


//  THIS IS USED WHEN DATA COME FROM THE DATA BASE 


const user = [
    {
       id:1,
       email:'Hotmail.com' 
    },
    {
      fullName:'Anurag',
      age:23
    }
]

user[1].email  

console.log(tinderuser);

console.log(object.keys(tinderuser));
console.log(object.values(tinderuser));
console.log(object.LastName);



