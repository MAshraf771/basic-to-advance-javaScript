//! lexical scoping
// it mean where are you physically available
// it totally depend that what you can access
function abcd() {
  let a = 10;
  return function efg() {
    console.log(a);
  };
}
//! dynamic scoping
// it defend that from where it call and what value it get
let age = 19;
function abcde() {
  console.log(age);
}
function calls() {
  let age = 19;
  abcd();
}
calls;
