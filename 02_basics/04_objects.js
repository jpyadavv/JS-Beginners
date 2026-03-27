// const tinderUser = new Object(); //Sigle turn object
const tinderUser= {};  //Non-single turn object
tinderUser.id = "123abc";
tinderUser.name ="Jai";
tinderUser.isLoggedIn = false

// console.log(tinderUser);

const regularUser = {
    email: "some@gmail.com",
    fullName: {
        userFullName: {
            firstName: "Jai",
            lastName: "Parkash"
        }
    }
    
}
// console.log(regularUser);
const obj1= {1: "a", 2: "b"};
const obj2= {3:"a", 4: "b"};
const result =Object.assign({}, obj1, obj2);
// const result ={...obj1, ...obj2}
// console.log(result);

const users = [
    {
        id: 1,
        email: "j@gmail.com"
    },
    {
        id: 1,
        email: "j@gmail.com"
    },
    {
        id: 1,
        email: "j@gmail.com"
    }
]

users[1].email
console.log(tinderUser);

console.log(Object.keys(tinderUser));
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser));
console.log(tinderUser.hasOwnProperty('isLoggedIn'));