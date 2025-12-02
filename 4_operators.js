// Arithmetic, comparison, logical, assignment, unary ternary

// + -* / % **
// ===
// <> =>! != !== !!
// &&
// ?:

console.log(10 + 10);
console.log(13 - 11);
console.log(10 * 101.1);
console.log(10 / 100.1);
console.log(10 % 100.1);
console.log(10 ** 100.1);

let a = 24;
let b = 23;
if (a >= b || a <= b) {
  if (a > b) {
    console.log("a win");
  }
  if (b > a) {
    console.log("a win");
  } else {
    console.log("tide");
  }
}

console.log(a !== b);

console.log(!a > b);
// unary operator
let age = 18;
age++;
console.log(age);

let x = 3;
let y = ++x;
console.log(x, y);

let m = 10;
console.log(m--);
console.log(m);
