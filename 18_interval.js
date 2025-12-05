let count = 10;
let interVal = setInterval(() => {
  if (count >= 1) {
    count--;
    console.log(count);
  } else clearInterval(interVal);
}, 1000);
