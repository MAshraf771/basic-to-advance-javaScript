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

dataBase(
  "coding",
  () => {
    console.log(`data is saved`);
    dataBase(
      "hello",
      () => {
        console.log("second data saved");
        dataBase(
          "khan",
          () => {
            console.log("third data saved");
            dataBase(
              "jee",
              () => {
                console.log("fourth data saved");
              },
              () => {
                console.log(`weak connection  fourth data not saved`);
              }
            );
          },
          () => {
            console.log(`weak connection  third data not saved`);
          }
        );
      },
      () => {
        console.log(`weak connection  second data not saved`);
      }
    );
  },
  () => {
    console.log(`weak connection  data not saved`);
  }
);
