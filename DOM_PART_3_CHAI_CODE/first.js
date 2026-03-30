// 0: li1: li2: lilength: 3[[Prototype]]: NodeListentries: ƒ entries()forEach: ƒ forEach()item: ƒ item()keys: ƒ keys()length: (...)values: ƒ values()constructor: ƒ NodeList()Symbol(Symbol.iterator): ƒ values()Symbol(Symbol.toStringTag): "NodeList"get length: ƒ length()[[Prototype]]: Object
//    tempLiList[0].style.backgroundColor = "green"
// 'green'
// tempLiList.style.color = 'black'
// VM11437:1 Uncaught TypeError: Cannot set properties of undefined (setting 'color')
//     at <anonymous>:1:24
// (anonymous) @ VM11437:1
//    tempLiList[0].style.colo = "green"
// 'green'
//    tempLiList[0].style.color = "black"
// 'black'
// tempLiList.forEach(function(l){
//     l.style.backgroundColor = "red"
// })
// undefined



// const tempLiList = document.querySelectorAll('li');
// tempLiList[1].innerText = "Ranga"
// 'Ranga'

//


// const TempLilist = document.querySelectorAll('li')
// tempLiList[2].innerText = "Billa"
// 'Billa'


// Dekkho value baar baaar ese change hota hai complete select kr ke then use

// NodeList[0]
// NodeList[1]
// NodeList[2]

// index ke hisab se rakhna hoga 
