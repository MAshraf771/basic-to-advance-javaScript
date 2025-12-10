function main(fname) {
  function sayName() {
    console.log(fname);
  }
  return sayName;
}

let logName = main("muhammad ashraf");
logName();
logName();
// ex (2)

function adder(num) {
  function add(a) {
    return num + a;
  }
  return add;
}
let addTo5 = adder(5);
let addTo10 = adder(10);
console.log(addTo5(5));
console.log(addTo10(5));
