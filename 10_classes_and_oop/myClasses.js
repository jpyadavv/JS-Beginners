// //ES6

// class user{
//     constructor(usernname, email, password){
//         this.usernname = usernname;
//         this.email = email;
//         this.password = password;
//     }

//     encryptPassword(){
//         return `${this.password}abc`
//     }
//     ChangeUserName(){
//         return`${this.usernname.toUpperCase()}`
//     }
// }
// const jai = new user('Jai', "jai@123", "12345")
// console.log(jai.encryptPassword());
// console.log(jai.ChangeUserName());


//behind the scene
function user(username, email, password){
    this.usernname = username;
    this.email = email;
    this.password = password;
}
user.prototype.encryptPassword = function(){
    return `${this.password}abc`
}
user.prototype.ChangeUserName = function(){
    return`${this.usernname.toUpperCase()}`  
}
const pk = new user('pk', "jai@123", "12345")
console.log(pk.encryptPassword());
console.log(pk.ChangeUserName());