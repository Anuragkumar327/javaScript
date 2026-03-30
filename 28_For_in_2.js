let student = {
    name:"Anurag",
    Marks:{
        maths:90,
        Science:85,
        english: 95
    }
};

for(let key in student){
    if(typeof student[key]=== "object"){
        for(let subkey in student[key]){
            console.log(subkey,student[key][subkey]);
        }
    } else{
        console.log(key,student[key]);
    }
}