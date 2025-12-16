//  design pattern

//todo          (1) module pattern (IIFE)

//.Module Pattern.ek.design .pattern.hai jisme.hum apna.code.ek.self executing function (IIFE) .ke.andar. likhte.hain, taki variables.aur functions private rahen.

// Iske andar se hum sirf wahi cheezein return karte hain jo bahar use karni hain.

// Is pattern ka main fayda hai data hiding (encapsulation) aur clean structure, taaki code secure, reusable aur manageable ban sake.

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
    checkBalance,
    setBankBalance,
    widthDrawBalance,
  };
};
Bank().setBankBalance(40.1);
Bank().checkBalance();
Bank().widthDrawBalance(40.2);
