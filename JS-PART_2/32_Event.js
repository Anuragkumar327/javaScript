let modeBtn = document.querySelector("#mode");

let currMode = "Light";

modeBtn.addEventListener("click",()=>{
    if(currMode === "Light"){
        currMode = "Dark"
    } else{
        currMode = "Light";
    }

    console.log(currMode);

});