// const set = new Set();

// set.add("Apple");
// set.add("Banana");
// set.add("Orange");
// set.add("Orange");



// console.log(set);

// console.log(set.size);

// const arr = ["Apple","Banana","Orange","Apple"];

// const set = new Set(arr);

// const test = set.forEach(value => console.log(value));
// const test = Array.from(set);



// console.log(set.has("Banana"));
// console.log(test);


// ==================

// brute force

const arr = ["Apple", "Banana", "Orange", "Apple"];


const removeDuplicate = (arr) => {
    const newArr = [];
    arr.forEach(element => {
        if (!newArr.includes(element)) {
            newArr.push(element);
        }
    });

    return newArr;
}

console.log(removeDuplicate(arr));


// ===================

// Set implementation

const removeDupSet = (arr) =>{

    const set = new Set(arr);

    return Array.from(set);
}

console.log(removeDupSet(arr));


