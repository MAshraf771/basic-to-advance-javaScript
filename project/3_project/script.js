let h2 = document.querySelector("h2");
let progressBar = document.querySelector(".progress-bar");
let percentage = document.querySelector(".percentage");
let count = 0;
let sec = 2;

let interVal = setInterval(() => {
  if (count < 100) {
    count++;
    progressBar.style.width = `${count}%`;
    percentage.textContent = `${count}%`;
  } else {
    clearInterval(interVal);
    h2.textContent = "thank you";
  }
}, (sec * 1000) / 100);
