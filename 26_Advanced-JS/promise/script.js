// aap ek promise banaate ho jo ki do states mein se ek
// state me jaa sakta hai and wo yaa to resolve hoga ya to
// reject hoga ab wo kya hoga ye to waqt bataayega par humein
// dono ke litye code likhna padta hai

//                          or

//? A promise in JavaScript is an object that represents the eventual completion or failure of an asynchronous operation. It allows you to handle asynchronous operations more easily and cleanly by providing a way to write asynchronous code that looks synchronous.

// let pr = new Promise((res, rej) => {
//   setTimeout(() => {
//     let rand = Math.floor(Math.random() * 10);
//     if (rand > 5) {
//       res(rand);
//     } else {
//       rej("error");
//     }
//   }, 1000);
// });

// pr.then((val) => {
//   console.log(val);
// }).catch((err) => {
//   console.log(err);
// });

//?  ex
let p1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("p1");
  }, 1000);
});
let p2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("p2");
  }, 2000);
});
let p3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("p3");
  }, 1000);
});
let result = Promise.race([p1, p2, p3]);
result
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  });
