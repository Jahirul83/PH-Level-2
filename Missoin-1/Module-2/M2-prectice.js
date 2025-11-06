const course1 = {name: "Web development"};
const course2 = {name: "Next Level"};

const obj = {};

 obj[course2] = {courseId : "level2"}
 obj[course1] = {courseId : "level1"}

console.log(obj["[object Object]"]);
console.log(obj);