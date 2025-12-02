//  primitives ->  those value which you try  copy and you get  real copy
//  string,number,boolean,null ,undefined,symbol,bigint

//  reference -> those value which you try  copy and you get  real reference instead of copy
//  arrays,object,function

let a = 12;
let num = Number("10");
a += num;

let str = "i am software engineer ";
let str2 = String(10);
a += str2;

let isNumber = Boolean("10");
isNumber;

let b = null;
b = 12;

let obj = {
  uId: 1,
  name: "khan",
};
let uId = Symbol("uId");
obj[uId] = "002";
obj;

// type coercion it is a concept where one type convert automatically
console.log("5" + 5);
console.log("5" - 5);
console.log(true - false);
console.log(true + true);

// truthy vs falsy values

//  0,false,"",null NaN,  document.all
