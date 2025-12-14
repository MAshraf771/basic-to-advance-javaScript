// S. __ proto = String .__ proto = Object __ proto=null

// X .__proto = Number .__ proto = Object = null

// v .__ proto = Boolean .__ proto = Object = null

let p1 = {
  Xp1: "i am p1",
};
let p2 = {
  Xp2: "i am p2",
};
let p3 = {
  Xp3: "i am p3",
  __proto__: p1,
};

console.log(p3.Xp1);

class Objects {
  constructor() {
    this.Fname = "ashraf";
  }
  getName() {
    return this.Fname;
  }
  getHello() {
    console.log("this is hello");
  }
}
let s1 = new Objects();
s1.getName();
let s2 = { __proto__: Objects.prototype };

console.log(s2.getHello());
