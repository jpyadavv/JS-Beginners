function multipleBy(num){
    return num * 5;
}
multipleBy.power = 2;
console.log(multipleBy(5));
console.log(multipleBy.power);
console.log(multipleBy.prototype);

function creatUser (username, score){
    this.username = username;
    this.score = score;
}
creatUser.prototype.printMe = function(){
    console.log(`score is ${this.score}`);
}
const chai = new creatUser ("chai", 25)
const tea = new creatUser("tea", 250);
chai.printMe();
tea.printMe();