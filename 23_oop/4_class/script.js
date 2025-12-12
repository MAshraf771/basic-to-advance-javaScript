class Panicle {
  constructor(size, color, prize, qty) {
    this.size = size;
    this.color = color;
    this.prize = prize;
    this.qty = qty;
  }
  write(text) {
    let h1 = document.createElement("h1");
    h1.innerText = text;
    h1.style.color = this.color;
    h1.style.fontSize = this.size;
    document.body.appendChild(h1);
  }
}
let us1 = new Panicle(40, "red", 35, 100);
us1.write("this is panicle");
