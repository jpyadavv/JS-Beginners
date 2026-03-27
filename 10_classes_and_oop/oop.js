const user = {
    username: "Jai",
    loginCount: 9,
    signedIn: true,
    getUserDetails: function(){
        console.log(`Username:${this.username}`)
    }
}
console.log(user.username);
console.log(user.getUserDetails());


function User(username, loginCount, isLoggedIn){
    this.username = username;
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn;

    this.greeting = function(){
        console.log(`Welcome ${this.username}`);
    }

    return this;
}
const userOne = new User('Jai', 12, true);
const userTwo = new User("Jai Parkash", 11, false);
console.log(userOne);
console.log(userTwo);