// In this File Date Section is used in the JS



let mydate = new Date()
console.log(mydate.toString());  // Fri Jan 02 2026 09:31:35 GMT+0530 (India Standard Time)

console.log(mydate.toDateString());  // Fri Jan 02 2026

console.log(mydate.toLocaleString());// 2/1/2026, 9:31:35 am

console.log(mydate.toTimeString()); // 09:31:35 GMT+0530 (India Standard Time)

console.log(typeof mydate);  // OBJECT format




// CREATING MY OWN DATE IN THIS FORMAT

let myCreatedDate = new Date(2026,0,1,5,3)
console.log(myCreatedDate.toLocaleString());

// 1/1/2026, 12:00:00 am
// creating own Date and Time through LocaleString()

// Creating some Own Format

// dd-mm-yy
// yy-mm-dd

let OwnDateSheet = new Date("2026-01-28") // yy-mm-dd reverse ho raha hai
console.log(OwnDateSheet.toLocaleString()); // 28/1/2026


//Concerting the value in second 

let myTripPlan = Date.now()
console.log(Date.now());  // Showing the cureent Value

console.log(Math.floor(Date.now()/1000)); 
// The value converted into second


let Mydate = new Date()
console.log(Mydate);

console.log(Mydate.getDate());// Get the date of the Month

console.log(Mydate.getDay()); // Get the Day of the Month Friday today : (5)

console.log(Mydate.getHours()); // Get the Hour of the Month

 
let newDate = new Date()
console.log(newDate);
console.log(newDate.getDate());
console.log(newDate.getDay());

newDate.toLocaleDateString('default',{
    weekday:"long",
    day:Animation,
})

