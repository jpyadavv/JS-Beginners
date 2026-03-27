function sayMyName(){
    console.log("Jai");
    console.log("Parkash");
}
// sayMyName();

// function addTwo(a, b){
//     console.log(a+b);
// }
// const result = addTwo(4,3);
// console.log("Result:"+ result)

function addTwoNumber(number1, number2){
  return number1+number2;

}
const result=addTwoNumber(3, 4);
// console.log("Result: "+result);

function loginUserMessage(username){
    return `${username} just logged in`
}
// console.log(loginUserMessage("Jai"));
function calculateCartPrice(...num1){
    return num1 

}
console.log(calculateCartPrice(200,400,500,2000));

const user = {
    username: "Jai",
    prices: 199
}
function handleObject(user){
    console.log(`Username is ${user.username} and price is ${user.price}`);

}
handleObject(user);
//handleObject (user)
handleObject({
    username: "Harshit",
    price:399
})

const myNewarray = [200, 400, 100, 600]
function returnSecondValue(getArray){
    return getArray[1];
}
console.log(returnSecondValue(myNewarray));