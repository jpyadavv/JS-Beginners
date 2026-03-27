const user = {
    username: "Jai",
    price: 999,
    welcomeMessage: function(){
        console.log(`${this.username}, welcome to website`);
        console.log(this);

    }
}
    // user.welcomeMessage()
    // user.username="sam"
    // user.welcomeMessage()
// console.log(this)

// function chai(){
//     let username = "jai";
//     console.log(this.username);
// }
// chai();

// const raka = function(){
//     let username="jai";
//     console.log(this.username);
// }
// raka();

const raka = ()=>{
    let username="jai";
    console.log(this);
}
// raka();

// const addTwo = ((num1, num2)=>{
//     return num1+num2; // explicit return

// })

const addTwo = (num1, num2)=> num1+num2; //Implicit return
// console.log(addTwo(2,3));

const useerName= ()=>({username:"jai"});
console.log(useerName());