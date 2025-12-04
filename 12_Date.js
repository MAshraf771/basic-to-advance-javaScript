let date = new Date();
let date2 = new Date();
console.log(date.toString());
console.log(date2.toDateString());
console.log(date.toLocaleDateString());
console.log(date.toLocaleTimeString());
console.log(date.toTimeString());
console.log(date.toUTCString());
console.log(date.toISOString());
console.log(date.toJSON());
console.log(date.getTime());
console.log(date.getFullYear());
console.log(date.getMonth());
console.log(date.getDate());
console.log(date.getDay());
console.log(date.getHours());
console.log(date.getMinutes());
console.log(date.getSeconds());
console.log(date.getMilliseconds());
console.log(date.getTimezoneOffset());
console.log(date.getUTCFullYear());
console.log(date.getUTCMonth());
console.log(date.getUTCDate());
console.log(date.getUTCDay());
console.log(date.getUTCHours());
console.log(date.getUTCMinutes());
console.log(date.getUTCSeconds());
console.log(date.getUTCMilliseconds());
console.log(date.getYear());
console.log(date.valueOf());
console.log(date.getTimezoneOffset());
date.toLocaleString("default", {
  day: "numeric",
  month: "long",
  year: "numeric",
  weekday: "long",
  hour: "numeric",
  minute: "numeric",
  second: "numeric",
  timeZoneName: "short",
});
