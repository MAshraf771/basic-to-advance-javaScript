// koi bhi code js mein line by. line chalega aur ye natural
// pattern bhi hota hai ki code line by line chale, but kabhi
// kabaar aise cases aate hai life mein jaha par aapka code
// wait krta hai and utni der mein agla code chal jaata hai

// sync vs async

// aisa code jo line by line chale hota hai sync code

// aisa code jo jab chalne ke liye ready ho jaaye tab chale
// wo hai async

// ex

console.log("h1");
console.log("h2");
setTimeout(() => {
  console.log("h3");
}, 1000);
console.log("h4");

// ex 2

function asyncFun(val) {
  setTimeout(() => {
    console.log(val);
  }, Math.floor(Math.random() * val) * 1000);
}
asyncFun(4);
