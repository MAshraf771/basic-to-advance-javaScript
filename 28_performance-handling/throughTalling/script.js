// debounce -> ek delay bataaoge tum utna delay jab bhi aayega action ka reaction milega

// throttle -> interval par chalunga, action agar hota raha and aapne ek interval bataya tio utne interval me aapka event chalega

let input = document.querySelector("input");
function throughTailing(fun, delay) {
  let timer = 0;
  return function (...args) {
    let now = new Date();
    if (now - timer >= delay) {
      timer = now;
      fun(...args);
    }
  };
}
input.addEventListener(
  "input",
  throughTailing(function (edx) {
    console.log(edx.target.value);
  }, 1000)
);
