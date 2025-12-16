function factory(pName, prize) {
  let stock = 10;
  return {
    pName,
    prize,
    buy(qty) {
      if (qty <= stock) {
        stock -= qty;
        console.log(`booked - ${stock} piece left`);
      } else {
        console.error("stock is not available");
      }
    },
    refill(qty) {
      stock += qty;
      console.log(`refilled the stock - ${stock} piece left`);
    },
    checkOut() {
      console.log(stock);
    },
  };
}

let iphone = factory("apple", 3000);
iphone.buy(30);
// iphone.checkOut();
// iphone.refill(5);
