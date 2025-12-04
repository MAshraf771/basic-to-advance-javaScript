let mark = [];
for (let index = 1; index <= 100; index++) {
  mark.push(index);
}
let marks = new Array(10, 30, 23, 54);

mark[3] = 101;
let newMar = mark;
newMar[3] = 3;
// mark

//  methods

// mark.push(10);
// mark.pop();
// mark.shift();
// mark.unshift(100);
// let m = mark.join(marks);
// let m = mark.at(1)
// let m = mark.concat(marks)
// let m = mark.copyWithin(10,) X
// let m = mark.every((e)=>{
//   e>10
// })
// let m = mark.some((e) => {
//   return e % 2 == 0;
// });
// let m = mark.filter((e) => {
//   return e > 40;
// });
// let m = mark.find((e) => {
//   return e % 2 == 0;
// });
// let m = mark.findIndex((e) => {
//   return e % 2 == 0;
// });
// let m = mark.findLast((e) => {
//   return e % 2 == 1;
// });
// let m = mark.findLastIndex((e) => {
//   return e % 2 == 1;
// });
// let m = mark.includes(101)
// let s = mark.reverse();
// let m = mark.slice(0,11)
// let m = mark.sort((a, b) => {
//   if (a > b) return 1;
//   if (a < b) return -1;
// });
// console.log(m);
