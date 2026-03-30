
const map = new Map();
map.set("IN","INDIA");
map.set("USA","UNITED STATE OF AMERICA");
map.set("FR","FRANCE");
map.set("IN","INDIA");

console.log(map.get("IN"));
console.log(map.get("FR"));

console.log("Map key part is printed\n");

console.log("Whole map is printed in this\n");

console.log(map);


console.log("Whole map printed use for off loop \n");

for (const key of map) {
    console.log(key);
}