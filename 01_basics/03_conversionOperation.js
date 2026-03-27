let score='33avc'

console.log(typeof score);
console.log(typeof (score));
let valueNumber = Number(score);
console.log(typeof valueNumber);
console.log(valueNumber);
// "33"=>33
// "33abc"=>NaN
// true=>1; false =>0
//null
//undefined


let isLoggedIn=1;
let bolleanIsLoggedIn= Boolean(isLoggedIn);
console.log(bolleanIsLoggedIn);

//1=>true; 0=>false
// ""=>false
//"jai"=>true

let someNumber =33;
let stringNumber = String(someNumber);
console.log(stringNumber);
console.log(typeof stringNumber);


//*********************Operations *******************

let value = 3
let negValue= -value;
console.log(negValue);
console.log(2**3); 

console.log("1" + 2);
console.log(1 + "2");
console.log("1" + 2 + 2);
console.log(1 + 2 +"2");

console.log(+true);
console.log(+"");



//Prefix and Postfix
let gameCounter=100;
gameCounter++;
console.log(gameCounter);//101
++gameCounter
console.log(gameCounter); //102
gameCounter--
console.log(gameCounter);//101
--gameCounter
console.log(gameCounter); //100