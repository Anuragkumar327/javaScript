// This is used when adding the object  in the cart contineously and then the value come after after addition
// Adding the value is done in this 

// Using the rest Operator (...num1)

function CalculateCartPrice(...num1){ // Rest opera used
    return num1
}

console.log(CalculateCartPrice(200,400,500));

// function is used in the object part

const user = {
    userName:"Anurag",
    price: "999",
}

function handelObject(anyObject){
        console.log(`User Name is ${anyObject.userName} and price of the course is ${anyObject.price}`);
}

handelObject(user)


// OBJECT IS PASSED TO A FUNCTION AND THEN THERE PROPERTY IS ACCESSED TO IT 

console.log("Another object is passed to function and then it is accessed");


const product = {
    name:"Laptop",
    price:"50000",
    brand:"HP",
};

function showProduct(productInformation){
    console.log(`${productInformation.name} and cost of this ${productInformation.price} and Name of the Brand is ${productInformation.brand} this is most reliable brand`);
}

showProduct(product);

// Another function is accessed via Object part 

console.log("another object is accessed another example ");

const Caritems = {
    itemName : "Shoes",
    price : 2000,
    quantity : 2,

};

function CalculateTotal(items){
    return items.price * items.quantity;
}

console.log(`Total price : ${CalculateTotal(Caritems)}`);

