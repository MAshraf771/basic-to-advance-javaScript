function loadScript(src, callback) {
  let script = document.createElement("script");
  script.src = src;
  document.head.appendChild(script);
  script.onload = () => callback(script);
  script.onerror = () => callback(new Error(`${script} not found `));
}

function promisifacation(fun) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      fun(...args, (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      });
    });
  };
}
let prom = promisifacation(loadScript);
prom("test.js")
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  });
// loadScript("./test.js", (error, script) => {
//   if (error) {
//     console.log(error);
//   } else {
//     console.log("script loaded");
//     console.log(script);
//   }
// });
