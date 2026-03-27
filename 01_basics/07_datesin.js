//Dates
 let myDate = new Date();
//  console.log(myDate.toString());
//  console.log(myDate.toDateString());
//  console.log(myDate.toLocaleString());
//  console.log(typeof myDate);

//  let myCreatedDate = new Date(2026, 0, 26);
//  console.log(myCreatedDate.toDateString());
let myCreatDate = new Date("03-16-2026");
console.log(myCreatDate.toLocaleString());

let myTimeStamp = Date.now();
console.log(myTimeStamp);
console.log(myCreatDate.getTime());
console.log(Math.floor(Date.now()/1000));
