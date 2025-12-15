let count = 0;
function dataBase2() {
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

async function runData() {
  try {
    let result1 = await dataBase2();
    console.log(result1);
    let result2 = await dataBase2();
    console.log(result2);
    let result3 = await dataBase2();
    console.log(result3);
    let result4 = await dataBase2();
    console.log(result4);
  } catch (error) {
    console.log(`error : ${error}`);
  }
}
runData();
