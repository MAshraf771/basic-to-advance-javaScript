//  when you have 1000 line of code so you do not want  to load all he code you want those code which you need so you split in file
let btn = document.querySelector("button");
btn.addEventListener("click", async () => {
  let heave = await import("./heavy.js");
  heave.heavyFun();
});
