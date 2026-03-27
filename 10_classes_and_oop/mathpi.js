const descripter = Object.getOwnPropertyDescriptor(Math,"PI");
console.log(descripter);
// console.log(Math.PI);
// Math.PI = 5;
// console.log(Math.PI);

const myNewObject= {
    name : "Ginger Chai",
    price: 250,
    isAvailable: true,
    orderChai: function(){
       console.log("Chai nhi bni");
    }
}
console.log(Object.getOwnPropertyDescriptor(myNewObject, "name"));

Object.defineProperty(myNewObject, 'name',{
    // writable: false,
    enumerable: true,
})
 console.log(Object.getOwnPropertyDescriptor(myNewObject, "name"));

for (let [key, value] of Object.entries(myNewObject)) {
    if(typeof value !== 'function'){
        console.log(`${key}: ${value}`);
    }

    
}