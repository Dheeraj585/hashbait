const numbers = [1, 2, 3, 4, 5];
const nums = [10, 20, 30, 40];
arr = ["1","2"];
const person = {
    name: "Aman",
    age: 25,
    occupation: "Developer"
};
const rect = {
    width: 10,
    height: 25,
   
};
function scopeExample() {
    if (true) {
        var x = "I am var";     
        let y = "I am let";     
        const z = "I am const";  
    }
    console.log("1. Scope Exaple : "+x);
}
const fruits = ["Apple", "Mango", "Banana", "Orange", "Grapes"];

function getSecondFruit() {
    return fruits[1];
}
function modifyArray(arr) {
    arr.push("New Element");
    arr.pop();               
    return arr;
}
function squareNumbers(arr) {
    return arr.map(num => num * num);
}
function getOddNumbers(arr) {
    return arr.filter(num => num % 2 !== 0);
}
function greetPerson(obj) {
    console.log(`Hello, my name is ${obj.name}. I am ${obj.age} years old and I work as a ${obj.occupation}.`);
}

function calculateArea(rect) {
    return rect.width * rect.height;
}
function getKeys(obj) {
    return Object.keys(obj);
}
function mergeObjects(obj1, obj2) {
    return { ...obj1, ...obj2 }   
}


function calculateSum(arr) {
    return arr.reduce((accumulator, current) => accumulator + current, 0);
}


scopeExample();
console.log("2."+getSecondFruit());

console.log("3. befor modification : "+ arr);
modifyArray(arr);
console.log("3. after modification : "+ arr);
console.log("4. square numbers : "+ squareNumbers(numbers));
console.log("5. Odd numbers : "+ getOddNumbers(numbers));
console.log("6. ");
greetPerson(person);
console.log("7.Area of rectangle : "+calculateArea(rect));
console.log("8.The keys for Person obj : "+getKeys(person));
console.log("9. ");

console.log(mergeObjects(person,rect));
console.log("10.Total Sum : "+calculateSum(nums));