//  function declaration

function fun() {
  console.log("my fun");
}
fun();

// function expression

let f = function () {
  console.log("my fun2");
};

f();

//  fat arrow fun

let fat = () => {
  console.log("func");
};
fat();

// dynamic val in fun

function student(stNam) {
  return `HI ${stNam} you are selected for the test `;
}
console.log(student("ashraf"));

function abcd(...val) {
  console.log(...val);
}

abcd(2, 4, 5);

//  hof

function hof(a, b, back) {
  return back(a, b);
}

console.log(
  hof(10, 19.3, (a, b) => {
    return a + b;
  })
);

//  pure vs impure func
// aisa fnc jo ki baahar ki value ko naa badle wo hai pure fnc

function pure() {
  let a = 10;
  console.log(a);
}
// aisa fnc jo baahar ki value ko badal de wo hai impure functions
let d = 2;
function impure() {
  return d++;
}

console.log(impure());

// closures -> ek fnc jo return kare ek aur function aur
// return hone waala function humesha youse karega parent fnc
// ka koi variable

function closures() {
  let n = "khan";
  return () => {
    return n;
  };
}
let myNam = closures();
myNam();
