class User {
    constructor (email, password){
        this.email = email;
        this.password = password
    }
    get email(){
        return this._email.toUpperCase()
    }
    set email(value){
         this._email=value
    }
    get password(){
        return `${this._password}jaiparkash`
    }
    set password(value){
        this._password = value
    }
}
const hitesh = new User("jai@123", "12345@abcd")
console.log(hitesh.password);
console.log(hitesh.email);