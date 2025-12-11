let object = {
  fName: "ashraf",
  age: 17,
};
function getAge(a, b) {
  console.log(this.age, a, b);
}
// getAge.call(object, 10, 40);
getAge.apply(object, [20, 40]);
