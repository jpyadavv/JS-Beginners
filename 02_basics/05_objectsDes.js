const course = {
    courseName: "Js",
    price: "999",
    courseInstructoe:"Jai"
}

course.courseInstructoe
const {courseInstructoe} = course;
const {courseInstructoe: instructor} = course;

console.log(courseInstructoe);
console.log(instructor);
/*
const navbar =({company}){   //destructuring

}
navbar(company="jai");
*/
