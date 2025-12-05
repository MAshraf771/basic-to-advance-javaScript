let circle = document.querySelector(".circle");
window.addEventListener("mousemove", (e) => {
  circle.style.top = `${e.clientY}px`;
  circle.style.left = `${e.clientX}px`;
});
