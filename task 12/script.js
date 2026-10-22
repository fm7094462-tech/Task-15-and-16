// Solve These Problems with Higher Order Functions (HOF)


// 1- Calculate and print the sum

const numbers1 = [10, 20, 30, 40, 50];

const sum = numbers1.reduce((total, number) => total + number, 0);

console.log(sum);

// Output: 150


// --------------------------------


// 2- Create a new array where every number is doubled

const numbers2 = [1, 2, 3, 4, 5];

const doubledNumbers = numbers2.map((number) => number * 2);

console.log(doubledNumbers);

// Output: [2, 4, 6, 8, 10]


// --------------------------------


// 3- Create a new array containing only the names

const users1 = [
    { id: 1, name: "Ahmed", age: 22 },
    { id: 2, name: "Mona", age: 25 },
    { id: 3, name: "Ali", age: 20 }
];

const names = users1.map((user) => user.name);

console.log(names);

// Output: ["Ahmed", "Mona", "Ali"]


// --------------------------------


// 4- Create a new array containing only even numbers

const numbers3 = [1, 2, 3, 4, 5, 6, 7, 8];

const evenNumbers = numbers3.filter((number) => number % 2 === 0);

console.log(evenNumbers);

// Output: [2, 4, 6, 8]


// --------------------------------


// 5- Return users whose age is 18 or greater

const users2 = [
    { name: "Ahmed", age: 17 },
    { name: "Mona", age: 22 },
    { name: "Ali", age: 15 },
    { name: "Sara", age: 30 }
];

const adults = users2.filter((user) => user.age >= 18);

console.log(adults);

// Output:
// [
//     { name: "Mona", age: 22 },
//     { name: "Sara", age: 30 }
// ]


// --------------------------------


// 6- Find the product with the name "Phone"

const products1 = [
    { id: 1, name: "Laptop", price: 30000 },
    { id: 2, name: "Phone", price: 15000 },
    { id: 3, name: "Tablet", price: 10000 }
];

const phone = products1.find((product) => product.name === "Phone");

console.log(phone);

// Output: { id: 2, name: "Phone", price: 15000 }


// --------------------------------


// 7- Check that all products have stock

const products2 = [
    { name: "Laptop", stock: 0 },
    { name: "Phone", stock: 0 },
    { name: "Tablet", stock: 5 }
];

const hasStock = products2.every((product) => product.stock > 0);

console.log(hasStock);

// Output: false


// --------------------------------


// 8- Calculate the cart total price

const cart = [
    { name: "Laptop", price: 30000 },
    { name: "Phone", price: 15000 },
    { name: "Tablet", price: 10000 }
];

const totalPrice = cart.reduce((total, product) => total + product.price, 0);

console.log(totalPrice);

// Output: 55000
