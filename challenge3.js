// Challenge 3: Even or Odd Checker
// Create a program that checks whether numbers from 1 to 20 are even or odd.

let evenCount = 0;
let oddCount = 0;

for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(`${i} is even`);
    evenCount++;
  } else {
    console.log(`${i} is odd`);
    oddCount++;
  }
}

console.log(`Summary: Even numbers: ${evenCount}, Odd numbers: ${oddCount}`);
