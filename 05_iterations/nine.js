const myNum= [1,2,3];
// const myTotal = myNum.reduce(function (acc, currentVal){
//     console.log(`acc: ${acc} and currentVal: ${currentVal}`);
//     return acc +currentVal;
// },0)

const myTotal = myNum.reduce((acc, cur)=>acc+cur, 0);
console.log(myTotal);

const shoppingCart =[
    {
        itemName: "Js course",
        price: 2999
    },
    {
        itemName: "Python course",
        price: 999
    },
    {
        itemName: "Mobile Dev course",
        price: 5999
    },
    {
        itemName: "Data Science course",
        price: 12999
    },
]

const totalPrice=shoppingCart.reduce((acc, item)=> acc + item.price, 0);
console.log(totalPrice);
