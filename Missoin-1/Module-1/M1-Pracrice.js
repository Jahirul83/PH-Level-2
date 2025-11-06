// 1---------------------------

// const startTime = performance.now();
// for (let i = 1; i <= 5000; i++) {
//     console.log(i);  
// }

// const endTime = performance.now();

// console.log(`The start time is ${startTime} ms & the end time is ${endTime} ms`);
// console.log(`the code took ${endTime - startTime} ms`);

// 2----------------------

// console.time("task");
// for (let i = 0; i < 500; i++) {
//     console.log(i);  
// }

// const endTime = performance.now();

// console.timeEnd("task");


const firstArray = [];
const secondArray = [];


for (let i = 0; i < 600000; i++) {
    if (i < 300000) firstArray.push(i);

    secondArray.push(i);
}
const firsUserList = firstArray.map((number) => ({ userId: number }))
const secondUserList = secondArray.map((number) => ({ userId: number }))

// console.log("first Array", firstArray.length);
// console.log("second Array", secondArray.length);

// console.time("map1");
// const firsUserList = firstArray.map((number) => ({ userId: number }))
// console.timeEnd("map1");


// console.time("map2");
// const secondUserList = secondArray.map((number) => ({ userId: number }))
// console.timeEnd("map2");

console.time("find");

// const user = secondUserList.find(user => user.userId === 200)

const user = secondUserList[500]

console.timeEnd("find");


// -------------set---------------

