// var let const

var a = 10;
let b = 12;
const c = 15;

var a = 12;
// let a = 10
// c = a

// (global,block,functional)
var myName = "khan";

{
  var myName = "ashraf";
}
console.log(myName);

function functionalScope() {
  var fName = "khan";
}
// console.log(fName);
