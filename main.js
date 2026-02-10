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

