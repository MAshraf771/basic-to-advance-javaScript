//  module pattern and revealing pattern are almost same in revealing pattern we just change the name of fun during return in object
// ex

let Bank = function () {
  let bankBalance = 30000;
  function checkBalance() {
    console.log(bankBalance);
  }
  function setBankBalance(value) {
    bankBalance += value;
    console.log(bankBalance);
  }
  function widthDrawBalance(val) {
    if (val <= bankBalance) {
      bankBalance -= val;
      console.log(bankBalance);
    }
  }
  return {
    check: checkBalance,
    setBalance: setBankBalance,
    widthDraw: widthDrawBalance,
  };
};
