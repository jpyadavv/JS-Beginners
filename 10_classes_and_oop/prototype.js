let myName = "jai   "
let myChannel = "JAi    "
console.log(myName.trueLength);


let myHero = ["Thor", "spiderman"]
let heroPower = {
    thor: "Hammer",
    spiderman: "Sling",

    getSpiderPower: function(){
        console.log(`Spidy power is ${this.spiderman}`);
    }
}
Object.prototype.jai = function(){
    console.log(`jai is present in all objects`);
}
Array.prototype.heyJai = function(){
    console.log(`Jai Says hello`);
}

// heroPower.jai();
// myHero.jai()
// myHero.heyJai();
// heroPower.heyJai();



//inheritance

const user = {
    name: "Jai",
    email: "jai@123.com"
}
const Teacher = {
    makeVideo: true
}
const TeachingSupport = {
    isAvailable: false
}
const TASupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
    __proto__: TeachingSupport
}
Teacher.__proto__ = user

//modern syntax
Object.setPrototypeOf(TeachingSupport, Teacher)
let anotherUsername = "Jai Parkash      "
String.prototype.trueLength = function(){
    console.log(`${this}`);
    console.log(`True length is: ${this.trim()}`);
}
anotherUsername.trueLength();
"jai".trueLength();
"iceTea".trueLength();