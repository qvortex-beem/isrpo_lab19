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
