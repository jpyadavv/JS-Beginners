//Singleton
// ex= object.create


//Object literals
const mySym= Symbol("Key1");
const JsUser={
    name: "Jai",
    [mySym]: "key1",
    age: 23,
    location: "mohali",
    email: "jai@123.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]

}
// console.log(JsUser.email);
// console.log(JsUser["email"]);
// console.log(JsUser[mySym]);
// console.log(JsUser);
// console.log(typeof Symbol);// Function
// JsUser.age=24;
// Object.freeze(JsUser);
// JsUser.age=25;
// console.log(JsUser);

JsUser.greeting = function(){
    console.log("Hello Js User");
}
// console.log(JsUser.greeting());

JsUser.greetingTwo = function(){
    console.log(`Hello js user, ${this.name}`);
}
console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());
