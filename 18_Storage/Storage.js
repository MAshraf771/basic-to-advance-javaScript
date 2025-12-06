// LocalStorage
// -> aapke browser ke andar data store karna
// jo ki browser band hone par bhi delete nahi hoga

// session storage -> ye aapka data temporarily store karta
// hai matlab ki tab band hua aur data gaya

// cookies -> ye bhi data store karta hai and aapka data
// browser ke cookies naam ki property mein save hota hai and
// ye cookie concept kam data ya light data ke liye hota

//!  local storage

// localStorage.setItem("name", "ashraf");
// let val = localStorage.getItem("name");

// localStorage.removeItem("name");

// localStorage.setItem("name", "khan");

//!  session storage
// sessionStorage.setItem("name", "ashraf ");
// let val = sessionStorage.getItem("name");
//! cookies

// browser mein chhota data store karne ke liye cookies ka
// istemaal hota hai

// cookies ~4kb

// localstorage sessionStorage - ~5Mb
// !  the  data that you store on cookies is send to server automatically when the pag eis reload

// document.cookie = "email=muhammadAshrafP04";
// document.cookie = "password=ashraf ";

//!  array in local Storage
let arr = [10, 20, 30, 40, 50];
let obj = { name: "khan", age: 17 };
localStorage.setItem("data", JSON.stringify(arr));
localStorage.setItem("obj", JSON.stringify(obj));
let data = JSON.parse(localStorage.getItem("obj"));
