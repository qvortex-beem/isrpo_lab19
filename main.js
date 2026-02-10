for (let i = 0; i < 5; i++) {
   console.log(i);
}
for (let i = 1; i <= 10; i++) {
   console.log(i);
}

let count = 0;
while (count < 3) {
   console.log("count: ", count);
   count++;
}

let number = 5;
while (number >= 0) {
   console.log(number);
   number--;
}

let doValue = 0;
do {
   console.log("Value: ", doValue);
   doValue++;
} while (doValue < 3);

for (let i = 0; i < 10; i++) {
   if (i === 5) {
      break;
   }
   console.log(i);
}

for (let i = 0; i < 10; i++) {
   if (i === 5) {
      continue;
   }
   if (i === 8) {
      break;
   }
   console.log(i);
}

for (let i = 1; i <= 3; i++) {
   for (let j = 1; j <= 3; j++) {
      console.log(`i = ${i}, j = ${j}`);
   }
}

for (let i = 1; i < 5; i++) {
   console.log("*".repeat(i));
}

function sum(a, b) {
   return a + b;
}
console.log(sum(3, 5));

function multiply(a, b) {
   return a * b;
}
console.log(multiply(2, 5));

function sayHello(name) {
   console.log(`Hello, ${name}`);
}
sayHello("Мещеряков");

function printInfo(name, age) {
   return `Имя: ${name}, возраст ${age}`;
}
console.log(printInfo("марк", 19));

function greet(name = "Гость") {
   console.log("Привет, " + name);
}
greet();
greet("анастасия");

function calculateDiscount(cost, percent = 10) {
   return cost * (100 - percent);
}
console.log(calculateDiscount(100, 5));

const add = function (a, b) {
   return (a = b);
};
console.log(add(2, 3));

function makeCounter() {
   let count = 0;
   return function () {
      count++;
      return count;
   };
}
const counter = makeCounter();
console.log(counter());
console.log(counter());
console.log(counter());

function sumFunc(a, b) {
   return a + b;
}

const sumFunc2 = (a, b) => a + b;

const double = (x) => x * 2;

let numberArr = [1, 2, 3, 4, 5];
console.log(numberArr);

console.log(numberArr[0]);
console.log(numberArr[1]);

const colorArr = [255, 130, 0];
console.log(colorArr[0]);
console.log(colorArr.at(-1));
colorArr[1] = 255;
console.log(colorArr);

console.log(numberArr.length);

numberArr.push(10);
console.log(numberArr);

numberArr.pop();
console.log(numberArr);

const emptyArr = [];
emptyArr.push("Дамир", "Олег", "Артем");
emptyArr.pop();
console.log(emptyArr);

let numbers2 = [10, 20, 30];
for (let i = 0; i < numbers2.length; i++) {
   console.log(numbers2[i]);
}
for (let value of numbers2) {
   console.log(value);
}
let mixedArray = [1, "text", true, 3.14];
console.log(mixedArray);

console.log(numbers2.includes(1));
console.log(numbers2.includes(2));
console.log(fruits.includes("яблоко"));

const cityArr = ["москва", "вашингтон", "токио"];
if (cityArr.includes("москва")) {
   console.log(cityArr.indexOf("москва"));
}

let user2 = {
   name: "ivan",
   age: 20,
   inStudent: true,
};
console.log(user2);

console.log(user2.name);
console.log(user2.age);
console.log(user2["name"]);

const book = {
   title: "война и мир",
   author: "толстой",
   year: "19xx",
};

console.log(book.title);
console.log(book.author);
console.log(book.year);

user2.age = 30;
user2.name = "Кирилл";
delete user2.inStudent;
console.log(user2);

let user2 = {
   name: "Ivan",
   age: 20,
   isStudent: true,
   sayHello: function () {
      console.log(`Hello, my nae is ${name}`);
   },
};

user2.sayHello();

const car = {
   brand: "bmw",
   year: "2025",
   getInfo: function () {
      console.log(`бренд: ${this.brand}, год: ${this.year}`);
   },
};

for (let key in user2) {
   console.log(key + ": " + user2[key]);
}

const product = {
   a: 1,
   b: 2,
   c: 3,
};
for (let key in product) {
   console.log(key);
}

let student = {
   name: "Григорий",
   skills: ["HTML", "CSS", "JS"],
   address: {
      city: "Волжский",
      street: "Пушкина",
   },
};

console.log(student.skills[0]);
console.log(student.address.city);
