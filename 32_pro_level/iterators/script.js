//  iterator pattern
function makeIterator(start = 0, end = Infinity, step = 1) {
  let nextStart = start;
  let iterationCount = 0;
  return {
    next() {
      let result;
      if (nextStart < end) {
        console.log(end, "end");
        console.log(nextStart, "nextStart");
        console.log(iterationCount, "iterationCount");

        result = { value: nextStart, done: false };
        nextStart = nextStart + step;
        iterationCount++;
        return result;
      }
      result = { value: iterationCount, done: true };
      console.log(end, "end1");
      console.log(nextStart, "nextStart1");
      console.log(iterationCount, "iterationCount1");
    },
  };
}

let myIt = makeIterator(1, 5, 1);
let result = myIt.next();
while (!result.done) {
  console.log(result.value);
  result = myIt.next();
}
