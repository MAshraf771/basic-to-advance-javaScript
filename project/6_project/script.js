let formContainer = document.querySelector(".form-container");
let form = document.querySelector("form");
let cards = document.querySelector(".card");

let CardContainer = document.querySelector(".card-container");
let imgUrl = document.querySelector("input[name=imgUrl]");
let fName = document.querySelector("input[name=fName]");
let homeTown = document.querySelector("input[name=homeTown]");
let Purpose = document.querySelector("input[name=Purpose]");
let selected = document.querySelectorAll("type[name=checkbox]");
let upBtn = document.querySelector(".upBtn");
let Edit = document.querySelector(".Edit");
let closeBtn = document.querySelector(".close");
let downBtn = document.querySelector(".downBtn");
let carBody = document.querySelector(".card-body");
let colors = document.querySelectorAll(".colors");
function saveToLocalStorage(obj) {
  if (localStorage.getItem("task") === null) {
    let newTask = [];
    newTask.push(obj);
    localStorage.setItem("task", JSON.stringify(newTask));
  } else {
    let oldTask = JSON.parse(localStorage.getItem("task"));
    oldTask.push(obj);
    localStorage.setItem("task", JSON.stringify(oldTask));
  }
}

Edit.addEventListener("click", () => {
  formContainer.style.display = "inline-block";
  CardContainer.style.display = "none";
});
closeBtn.addEventListener("click", () => {
  CardContainer.style.display = "";

  formContainer.style.display = "none";
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let imageUrl = imgUrl.value.trim();
  let FullName = fName.value.trim();
  let HomeTownVal = homeTown.value.trim();
  let purpose = Purpose.value.trim();
  let selects = false;
  selected.forEach((item) => {
    if (item.checked) {
      selects = item.value;
    }
  });
  if (
    imageUrl === "" ||
    FullName === "" ||
    HomeTownVal === "" ||
    purpose === ""
  ) {
    return;
  }
  saveToLocalStorage({ imageUrl, FullName, HomeTownVal, purpose, selects });
  CardContainer.style.display = "";

  formContainer.style.display = "none";
  form.reset();
  showCard();
});
function showCard() {
  let allCard = JSON.parse(localStorage.getItem("task")) || [];
  console.log(allCard);

  allCard.forEach((item) => {
    cards.innerHTML += `
     <div class="card-body">
          <div class="image">
            <img src="../img/1f2f856bf3a020ed8ee9ecb3306ae074.jpg" alt="">
          </div>
          <h2>${item.FullName}</h2>
          <div class="about-home">
            <p>home town</p>
            <p class="homeTown">${item.HomeTownVal}</p>
          </div>
          <div class="about-booking">
            <p>Booking</p>
            <p class="booking">${item.purpose}</p>
          </div>
          <div class="call-btn">
            <button class="call">call</button>
            <button class="massege">massage</button>
          </div>
        </div>
    `;
  });
}
showCard();
function UpdateSack() {
  let cards = document.querySelectorAll(".card .card-body");
  cards.forEach((card, index) => {
    card.style.zIndex = 3 - index;
    card.style.transform = `translateY(${index * 10}px) scale(${
      1 - index * 0.02
    })`;
    card.style.opacity = ` ${1 - index * 0.02}`;
  });
}
upBtn.addEventListener("click", function () {
  console.log(cards.lastElementChild);
  let lastChild = cards.lastElementChild;
  if (lastChild) {
    cards.insertBefore(lastChild, cards.firstElementChild);
    UpdateSack();
  }
});
downBtn.addEventListener("click", function () {
  let firstChild = cards.firstElementChild;
  if (firstChild) {
    cards.appendChild(firstChild);
    UpdateSack();
  }
});

colors.forEach((color) => {
  color.addEventListener("click", (edx) => {
    if (edx.target.classList.contains("green")) {
      console.dir((color.style.backgroundColor = "green"));

      console.log("yes");
    }
    if (edx.target.classList.contains("yellow")) {
      console.log(color);

      console.log("yes");
    }
    if (edx.target.classList.contains("blue")) {
      console.log(color);

      console.log("yes");
    }
    if (edx.target.classList.contains("pink")) {
      console.log(color);

      console.log("yes");
    }
  });
});
