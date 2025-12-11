// The this keyword in JavaScript refers to the object that is currently executing the function.

// Interview Definition:

// In JavaScript, the this keyword refers to the object that is currently executing the code. Its value depends on how a function is called — in methods it refers to the object, in regular functions it refers to the global object (or undefined in strict mode), and in arrow functions it inherits this from the parent scope.

// Interview Definition:

// In JavaScript, call(), apply(), and bind() are methods used to set the value of this in a function.

// call() invokes the function immediately, passing arguments individually.

// apply() also invokes the function immediately, but takes arguments as an array.

// bind() returns a new function with a permanently bound this value, which can be called later.
// ===============================this in global=====================================

// 1
console.log(this);

// 2
function abcd() {
  console.log(this);
}

abcd();
// 3
let obj = {
  names: "ashraf",
  sayName: function () {
    console.log(this);
  },
};
obj.sayName();

// 3
let object2 = {
  names: "ashraf",

  sayName: () => {
    console.log(this);
  },
};
object2.sayName();

document.querySelector("button").addEventListener("click", (edx) => {
  console.log(this.innerHTML);
});

// 4
let obj3 = {
  fName: "ashraf",
  age: 17,
  getAges: function () {
    function s() {
      console.log(this.age);
    }
    s();
  },
};

obj3.getAges();
let obj4 = {
  fName: "ashraf",
  age: 17,
  getAges: function () {
    let s = () => {
      console.log(this.age);
    };
    s();
  },
};

obj4.getAges();
