let container = document.querySelector(".container");
let second = document.querySelector(".second");
let third = document.querySelector(".third");

container.addEventListener(
  "click",
  () => {
    console.log("container");
  },
  true
);
second.addEventListener(
  "click",
  () => {
    console.log("second");
  },
  true
);
third.addEventListener(
  "click",
  () => {
    console.log("third");
  },
  true
);
