function* myGenerator(start, end, step) {
  for (let i = start; i <= end; i += step) {
    yield i;
  }
}
let h1 = document.querySelector("h1");
let btn = document.querySelector("button");
let gen = myGenerator(1, Infinity, 1);
// for (const element of gen) {
//   console.log(element);
// }

btn.addEventListener("click", () => {
  h1.textContent = gen.next().value;
});
