// A Factory Function in JavaScript is a function that creates and returns new objects. It allows you to generate multiple objects with similar properties and methods without using classes or the new keyword. Factory functions can also leverage closures to encapsulate private data

// ex
function FactoryFun(fName, age, IsStudent) {
  return {
    fName: fName,
    age: age,
    IsStudent: IsStudent,
    getStudentDetails: function () {
      return `my name is ${this.fName} and my age is ${this.age} and i am ${IsStudent} `;
    },
  };
}
let st1 = FactoryFun("ashraf", 18, "student");
let st2 = FactoryFun("ashraf", 20, "hacker");
console.log(st2.getStudentDetails());

console.log(st1 === st2);
