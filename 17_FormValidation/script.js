let names = document.querySelector("#name");
let arr = document.querySelector(".err");
let email = document.querySelector("#email");
let password = document.querySelector("#password");
let form = document.querySelector("form");
let emailErr = document.querySelector("#emial-error");
let passwordErr = document.querySelector("#password-error");

// form.addEventListener("submit", (edx) => {
//   edx.preventDefault();
//   if (names.value.length <= 3) {
//     arr.style.display = "block";
//   } else {
//     arr.style.display = "none";
//   }
// });

form.addEventListener("submit", (ds) => {
  ds.preventDefault();

  let emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

  let passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  let emails = emailRegex.test(email.value);
  let passwords = passwordRegex.test(password.value);
  if (!emails) {
    emailErr.textContent = "email in not correct";
  }
  if (!passwords) {
    passwordErr.textContent = "password in not correct";
  }
});

//   let emails = emailRegex.test(email.value);
//   let passwords = passwordRegex.test(password.value);
//   if (!emails) {
//     emailErr.textContent = "email in not correct";
//   }
//   if (!passwords) {
//     passwordErr.textContent = "password in not correct";
//   }
// });
