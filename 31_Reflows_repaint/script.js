// let ul = document.querySelector("ul");
// let t1 = performance.now();
// for (let i = 1; i < 101; i++) {
//   let li = document.createElement("li");
//   li.textContent = `li ${i}`;
//   ul.appendChild(li);
// }
// let t2 = performance.now();

// console.log(t2 - t1);

let ul = document.querySelector("ul");
let t1 = performance.now();
let space = document.createDocumentFragment();
for (let i = 1; i < 101; i++) {
  let li = document.createElement("li");
  li.textContent = `li ${i}`;
  space.appendChild(li);
}
ul.appendChild(space);
let t2 = performance.now();

console.log(t2 - t1);
