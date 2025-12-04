const obj = {};
obj.id = 1;
obj.name = "ashraf";
obj.age = 18;
obj.name = "khan";
let obj2 = new Object();

let d = {
  "my-name": "khan",
};

d["my-name"] = "ashraf";
console.log(d["my-name"]);

for (let ofs of Object.entries(obj)) {
  console.log(ofs);
}

//  ex
let studentObj = {
  name: "ashraf",
  age: 18,
  gender: "male",
  isMarried: false,
  skills: ["js", "css", "html"],
  address: {
    city: "karachi",
    country: "pakistan",
  },
  displayInfo: function () {
    console.log(this.name, this.age, this.gender);
  },
};
studentObj?.address?.country;
//  can an obj key be number and boolean
let myObj = {
  true: "yes",
  19: "love",
};
