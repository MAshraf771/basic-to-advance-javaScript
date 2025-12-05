let inputs = document.querySelectorAll("input");
let form = document.querySelector("form");
let container = document.querySelector(".card-container");
form.addEventListener("submit", (e) => {
  e.preventDefault();

  let card = document.createElement("div");
  card.classList.add("card");
  let cardImg = document.createElement("div");
  cardImg.classList.add("cardimg");
  let img = document.createElement("img");
  img.setAttribute("src", inputs[2].value);
  let h2 = document.createElement("h2");
  h2.textContent = inputs[0].value;
  let h3 = document.createElement("h3");
  h3.textContent = inputs[1].value;
  let p = document.createElement("p");
  p.textContent = inputs[3].value;
  cardImg.appendChild(img);
  card.appendChild(cardImg);
  card.appendChild(h2);
  card.appendChild(h3);
  card.appendChild(p);
  container.appendChild(card);
  inputs.forEach((el) => {
    if (el.type !== "submit") {
      el.value = "";
    }
  });
});
