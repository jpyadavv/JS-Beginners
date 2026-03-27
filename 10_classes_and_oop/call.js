function Setusername (username){
    // complex db calls
    this.username = username;
    console.log("called")
}
function createUser (username, email, password){
    Setusername (this,username)
    this.email = email
    this.password = password
}
const jai = new createUser("Jai", "jai@123.com", 123456);
console.log(jai);