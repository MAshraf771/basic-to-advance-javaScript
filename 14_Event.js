let li = document.querySelectorAll("li");
li.forEach((e) => {
  e.addEventListener("mouseenter", (es) => {
    e.style.fontSize = "50px";
    console.log(e.innerHTML);
  });
  e.addEventListener("mouseleave", (es) => {
    e.style.fontSize = "20px";
    console.log(e.innerHTML);
  });
});

let input = document.querySelector("input");
// input.addEventListener("focus", (e) => {
//   e.target.style.color = "red";
// });
input.addEventListener("input", (e) => {
  console.log(input.value);
  console.log(e.data);
});
let select = document.querySelector("select");
select.addEventListener("change", (edx) => {
  console.log(edx.target.value);
});
let lab = document.querySelector("#label");
select.addEventListener("change", (edx) => {
  lab.innerHTML = `selected ${edx.target.value}`;
});
let para = document.querySelector("#para");
document.addEventListener("keydown", (edx) => {
  if (edx.key === " ") {
    para.innerHTML = `key <b style="font-size:70px; text-transform:uppercase;">
space
</b> is pressed`;
  } else {
    para.innerHTML = `key <b style="font-size:70px; text-transform:uppercase;">${edx.key}</b> is pressed`;
  }
});
