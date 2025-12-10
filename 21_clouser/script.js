function main(fname) {
  function sayName() {
    console.log(fname);
  }
  return sayName;
}

let logName = main("muhammad ashraf");
logName();
logName();
