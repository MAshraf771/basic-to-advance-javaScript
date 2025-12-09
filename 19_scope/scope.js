// scope - functional scope, global scope and block scope

// function scope - function ke andar hi youse ho sakti hai
debugger;
function myFun() {
  var a = 10;
  let as = "ashraf";
  console.log(as);
}
// global scope - poore code mein kahi bhi youse ho skti hai
var b = 90;

// block scope - {} curly braces mein hi youse ho sakti hai
{
  var c = 20;
  let d = 33;
}

myFun();
let obj = {
  name: "ashraf",
  age: 17,
  getAge: function () {
    return this.age;
  },
};
let count = 10;
if (obj.hasOwnProperty("name")) {
  count++;
}
console.log(count);
