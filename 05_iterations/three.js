// for of
// ["","",""]
// [{}, {}, {}]

const arr = [1,2,3,4,5]
// for(const iterator of object){

// }
for (const i of arr){
    console.log(i);
}

const greeting = "Hello world!";
for(const greet of greeting){
    // console.log(`Each char is ${greet}`);
}

//Map
const map = new Map()
map.set('In', "India")
map.set('USA',"United States of America")
map.set('Fr', "France")

// console.log(map)

for (const [key, value] of map){
    console.log(key, ':-', value);
}

const myObject = {
    'game1': 'NFS',
    'game2': 'Spiderman'
}
for(let item of myObject) {
    console.log(item);
  
}
