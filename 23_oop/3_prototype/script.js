// agar tumhaara constructor function koi field apne prototype par attach
// karle to us constructor se banne waale sabhi new instances yaani ki
// objects ke paas wo field automatically chali jaati hai

function Panicle(size, color, prize, qty) {
  this.size = size;
  this.color = color;
  this.prize = prize;
  this.qty = qty;
}
Panicle.prototype.write = function (text) {
  let h1 = document.createElement("h1");
  h1.textContent = text;
  h1.style.color = this.color;
  h1.style.fontSize = `${this.size}px`;
  document.body.appendChild(h1);
};
let s1 = new Panicle(30, "red", 50, 101);
let s2 = new Panicle(40, "green", 50, 101);
let btn = document.querySelector("button");
btn.addEventListener("click", () => {
  s2.write("this is text from s2");
});
