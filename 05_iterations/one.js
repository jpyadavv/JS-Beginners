// for loop
const array =10
for (let index = 0; index <= array; index++) {
    const element = index;
    // console.log(element);
}

for (let i = 0; i <=10; i++) {
    console.log(`Outer loop value: ${i}`);
   for (let j = 0; j <=10; j++) {
    console.log(i+ "*"+ j + " = " + i*j);
    
   }
    
}

const myArray = ["Flash", "Batman", "Superman"];

for (let i = 0; i < myArray.length; i++) {
    const element = myArray[i];
    console.log(element);
    
}