// 1. Array Methods
function filterEvenNumbers(numbers) {
    return numbers.filter(num => num % 2 === 0);
}

function doubleNumbers(numbers) {
    return numbers.map(num => num * 2);
}

function sumArray(numbers) {
    return numbers.reduce((sum, num) => sum + num, 0);
}

// 2. Closures
function createCounter() {
    let count = 0;
    return function () {
        return ++count;
    };
}

function createMultiplier(multiplier) {
    return function (num) {
        return num * multiplier;
    };
}

// 3. Async / Await
async function fetchUserData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ id: 1, name: "John Doe" });
        }, 100);
    });
}

async function processData(number) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(number * 2);
        }, 50);
    });
}

// 4. Classes (OOP)
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce() {
        return `Hi, I'm ${this.name} and I'm ${this.age} years old.`;
    }
}

class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    getArea() {
        return this.width * this.height;
    }
}

// 5. Destructuring
function getFirstAndLast(array) {
    const [first, ...rest] = array;
    const last = array[array.length - 1];

    return { first, last };
}

module.exports = {
    filterEvenNumbers,
    doubleNumbers,
    sumArray,
    createCounter,
    createMultiplier,
    fetchUserData,
    processData,
    Person,
    Rectangle,
    getFirstAndLast
};
