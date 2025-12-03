// loop

//  kha se jana he -> kha tak jana hi -> kaise jana hi (for loop)
//  kha se jana he -> kab rukna hi  (for while)

// Q1.
for (let i = 1; i <= 100; i++) {
  console.log(i);
}
// Q2.

let idx = 10;
while (idx >= 1) {
  console.log(idx);
  idx--;
}

// Q3.
for (let nm = 1; nm <= 20; nm++) {
  if (nm % 2 === 0) {
    console.log("even", nm);
  }
}

// Q5.
let odd = 1;
while (odd < 16) {
  if (odd % 2 == 1) {
    console.log(odd);
  }
  odd++;
}
// Q6.
let tab = 1;

while (tab <= 10) {
  console.log(5 + "x" + tab + " = " + 5 * tab);

  tab++;
}
// Q7.

let sum = 0;
let i = 0;
do {
  sum += i;
  i++;
} while (i <= 100);
console.log(sum);

// Q8.

let us = 9;
for (let index = 0; index <= us; index++) {
  if (index % 2 == 0) {
    console.log("even", index);
  } else {
    console.log("odd", index);
  }
}
// Q9.
for (let n = 0; n <= 100; n++) {
  if (n % 3 === 0 && n % 5 === 0) {
    console.log(n);
  }
}
// Q10.

for (let mul = 0; mul <= 100; mul++) {
  if (mul % 7 === 0) {
    break;
  }
  console.log(mul);
}
