class User {
    constructor(username) {
        this.username = username;
    }

    logMe() {
        console.log(`Username: ${this.username}`);
    }

    createId() {
        return `123`;
    }
}

class Teacher extends User {
    constructor(username, email) {
        super(username); // ✅ correct
        this.email = email;
    }
}

const iphone = new Teacher("Jai", "jai@123");

// call the method properly
iphone.logMe();  

console.log(iphone.createId());