// if else else if
//  switch case
//  early return pattern
// let age = 18;
// if (age) {
//   if (age > 18) {
//     console.log("eligible");
//   } else if (age < 18) {
//     console.log("not eligible");
//   }
// }

// let day = "sunday";
// switch (day) {
//   case "sunday":
//     console.log("it sunday");
//     break;
//   case "monday":
//     console.log("it monday");
//     break;

//   default:
//     break;
// }

//  early return fun
function fetVal(val) {
  if (val < 25) return "D";
  else if (val < 50) return "B";
  else if (val < 75) return "C";
  else return "A";
}

console.log(fetVal(99));

function getGrade(score) {
  if (score >= 90 && score <= 100) {
    return "A+";
  } else if (score >= 80 && score <= 89) {
    return "A";
  } else if (score >= 70 && score <= 79) {
    return "B";
  } else if (score >= 60 && score <= 69) {
    return "C";
  } else if (score >= 33 && score <= 59) {
    return "D";
  } else if (score >= 70 && score <= 79) {
    return "B";
  } else if (score >= 0 && score <= 32) {
    return "Fail";
  }
}

console.log(getGrade(98));

// rock-paper-scissors

function rps(user, computer) {
  if (user === "rock" && computer === "scissor") return "user";
  if (user === "paper" && computer === "scissor") return "computer";
  if (user === "scissor" && computer === "rock") return "computer";
}
rps("rock", "scissor");
