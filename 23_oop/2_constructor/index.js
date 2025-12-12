// new keyword
// Creates a new empty object
// Sets this to that object

// Executes the constructor function

// Returns the object automatically
// Constructor + Prototype: Everyone shares the same book from the library
// ==========================constructor fun==================================================
let sa = prompt("enter text");
function Panicle(size, color, prize, qty) {
  this.size = size;
  this.color = color;
  this.prize = prize;
  this.qty = qty;
  this.write = function (text) {
    let h1 = document.createElement("h1");
    h1.textContent = sa;
    h1.style.color = this.color;
    h1.style.fontSize = `${this.size}px`;
    document.body.appendChild(h1);
  };
}
let s1 = new Panicle(30, "red", 50, 101);
let s2 = new Panicle(40, "green", 50, 101);
let btn = document.querySelector("button");
btn.addEventListener("click", () => {
  s2.write("this is text from s2");
});
// (for interviews):

// Defining methods inside the constructor creates a new copy for every object, while defining them on the prototype makes all objects share one method — saving memory and improving performance.
