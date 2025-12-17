let ul = document.querySelector("ul");

function add(n1, n2) {
  return n1 + n2;
}

document.querySelector("button").addEventListener("click", () => {
  let n1 = Math.floor(Math.random() * 10);
  let n2 = Math.floor(Math.random() * 10);
  let result = add(n1, n2);
  let li = document.createElement("li");
  li.textContent = result;
  ul.append(li);
});
