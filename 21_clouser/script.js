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
// ex 3

let btn = document.querySelector("button");
let h1 = document.querySelector("h1");
function textSize(size) {
  function fontSize() {
    h1.style.fontSize = `${size}px`;
  }
  return fontSize;
}
let size10 = textSize(10);
let size20 = textSize(20);
let size30 = textSize(30);
let size50 = textSize(50);
let size100 = textSize(100);
btn.addEventListener("click", size100);
