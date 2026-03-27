class User{
    constructor (username){
        this.username = username
    }
    logMe(){
        console.log(`USERNAME is ${this.username}`);
    }
}
class Teacher extends User{
    constructor(username, email, password){
        super(username)
        this.email = email;
        this.password = password
    }

    addCourse(){
        console.log(`A new course was added by ${this.username}`);
    }
}
const jai = new Teacher("Jai", "jai@123", "12345")
jai.addCourse();
const pk = new User("Java", "java@123", "123456");
pk.logMe();

console.log(jai instanceof User);