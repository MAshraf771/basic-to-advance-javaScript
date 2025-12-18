let user = {
  fName: "muhammad",
  LName: "ashraf",
  age: 17,
};

let proxyObj = new Proxy(user, {
  get(target, prop) {
    if (prop in target) {
      return Reflect.get(target, prop);
    } else {
      throw new Error("undefined");
    }
  },
  set(target, prop, value) {
    if (!prop in target) throw new Error(`${prop} is not exist `);
    switch (prop) {
      case "fName":
      case "LName":
        if (typeof value !== "string") {
          throw new Error(`${prop} must be string `);
        }
        break;
      case "age":
        if (typeof value !== "number") {
          throw new Error(`${prop} must be number `);
        }
        break;
      case "age":
        if (typeof value !== "number") {
          throw new Error(`${prop} must be number `);
        }
        break;

      default:
        Reflect.set(target, prop, value);
    }
  },
});

console.log((proxyObj.age = "1"));
