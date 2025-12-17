let count = 0;
function purePun(num) {
  let newCount = count;
  newCount += num;
}
purePun(2);

let d = (function () {
  let val = 10;
  return {
    get: () => {
      console.log(val);
    },
    set: (num) => {
      return (val = num);
    },
  };
})();

console.log(d.set(13));

// BMI

function BMI(weight, height) {
  return weight / (height * height);
}
console.log(BMI(45, 6));

// discount calculator

function discountCal(discount) {
  return function (price) {
    return price - price * (discount / 100);
  };
}
let price = discountCal(20);
console.log(price(340));

// =======================================
let a = [1, 2];
let b = [3, 4];
let ds = [...a, ...b];

// ds;

let obj = {
  name: "ashraf",
  age: 17,
  isMarred: false,
};
// obj
let my = new Map();
my.set("name", "ashraf");
my.set("age", 17);
my.set("isMarred", false);
my.get("name");

// ex
function myMap(arr, fun) {
  let newArr = [];
  for (let i = 0; i < arr.length; i++) {
    newArr.push(fun(arr[i], i, arr));
  }
  return newArr;
}
let as = myMap([40, 40, 50], (e) => e + 2);
console.log(as);
