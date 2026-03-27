const coading = ["js", 'ruby', 'java', 'python', 'cpp']
// coading.forEach( function(val){
//     console.log(val);
// })

// coading.forEach((item)=>{
//     console.log(item);
// })

coading.forEach((item, index, arr)=>{
    // console.log(item, index, arr);
})

const myCoding =[
    {
        languageName: "javascript",
        languageFileName: "js"
    },
    {
        languageName: "Python",
        languageFileName: "py"
    },
    {
        languageName: "java",
        languageFileName: "java"
    },
]

myCoding.forEach((item)=>{
    console.log(item.languageName);
})