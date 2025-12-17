//.debouncing-> aap.koi.action kar rahe ho.and.aap ye nahi chaahte har action-pe-kuchh.ho,  jab bhi mere actions ke beech mein koi.specific-gap aajaye to fir reaction perform ho

let input = document.querySelector("input");
function debouncing(fun, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fun(...args);
    }, delay);
  };
}
input.addEventListener(
  "input",
  debouncing(function (edx) {
    console.log(edx.target.value);
  }, 1000)
);
