let h1 = document.querySelector("h1");
let h2 = document.createElement("h2");
let container = document.querySelector(".container");
h1.innerHTML = "hello from ashraf";
let link = ` <link rel="stylesheet" href="13_Dom.css">`;

document.head.innerHTML += link;
h2.innerText = "js";

container.append(h2);

//
// let div = document;
