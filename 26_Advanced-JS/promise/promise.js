function dataBase(data, res, rej) {
  let netSpeed = Math.floor(Math.random() * 10 + 1);
  setTimeout(() => {
    if (netSpeed > 3) {
      res();
    } else {
      rej();
    }
  }, 1000);
}

// dataBase(
//   "coding",
//   () => {
//     console.log(`data is saved`);
//     dataBase(
//       "hello",
//       () => {
//         console.log("second data saved");
//         dataBase(
//           "khan",
//           () => {
//             console.log("third data saved");
//             dataBase(
//               "jee",
//               () => {
//                 console.log("fourth data saved");
//               },
//               () => {
//                 console.log(`weak connection  fourth data not saved`);
//               }
//             );
//           },
//           () => {
//             console.log(`weak connection  third data not saved`);
//           }
//         );
//       },
//       () => {
//         console.log(`weak connection  second data not saved`);
//       }
//     );
//   },
//   () => {
//     console.log(`weak connection  data not saved`);
//   }
// );
// use promise to resolve this problem
let count = 0;
function dataBase2(data, res, rej) {
  return new Promise((res, rej) => {
    let netSpeed = Math.floor(Math.random() * 10 + 1);
    setTimeout(() => {
      if (netSpeed > 3) {
        count++;
        res(`data saved ${count}`);
      } else {
        rej("weak connection  data not saved");
      }
    }, 1000);
  });
}

// dataBase2("ashraf")
//   .then((result) => {
//     console.log(`success: ${result}`);
//     return dataBase2("khan");
//   })
//   .then((result) => {
//     console.log(`success: ${result}`);
//     return dataBase2("jee");
//   })
//   .then((result) => {
//     console.log(`success: ${result}`);
//     return dataBase2("jee2");
//   })
//   .then((result) => {
//     console.log(`success: ${result}`);
//     return dataBase2("jee");
//   })
//   .then((result) => {
//     console.log(`success: ${result}`);
//     return dataBase2("jee3");
//   })
//   .catch((err) => {
//     console.log(`error: ${err}`);
//   });

// ex4

dataBase2("ashraf")
  .then((result) => {
    console.log(`success: ${result}`);
    return dataBase2("khan").then((result) => {
      console.log(`success: ${result}`);
      return dataBase2("khan3").then((result) => {
        console.log(`success: ${result}`);
        return dataBase2("khan4").then((result) => {
          console.log(`success: ${result}`);
          return dataBase2("khan5").then((result) => {
            console.log(`success: ${result}`);
            return dataBase2("khan6").then((result) => {
              console.log(`success: ${result}`);
              return dataBase2("khan7").then((result) => {
                console.log(`success: ${result}`);
                return dataBase2("khan8");
              });
            });
          });
        });
      });
    });
  })
  .catch((err) => {
    console.log(`error: ${err}`);
  });
