let form = document.querySelector("form");
let fullName = document.querySelector("#name");
let role = document.querySelector("#role");
let bio = document.querySelector("#bio");
let url = document.querySelector("#url");
let cardContainer = document.querySelector(".card-container");
console.log(fullName, role, bio, url);

let taskManager = {
  User: [],
  init: function () {
    form.addEventListener("submit", this.submitFun.bind(this));
  },
  submitFun: function (edx) {
    this.User.length = "";
    edx.preventDefault();
    this.AddUser();
    form.reset();
  },
  AddUser: function () {
    this.User.push({
      fullName: fullName.value,
      role: role.value,
      bio: bio.value,
      url: url.value,
    });
    console.log(this.User);
    this.RenderUi();
    form.reset();
  },
  RenderUi: function () {
    this.User.forEach((item) => {
      cardContainer.innerHTML += `
        <div class="card">
        <div class="card-img">
          <img src="../img/01be94b0b5bf03a50b5d6c4bfec78063.jpg" alt="">
        </div>
        <div class="card-body">
          <h3 class="name">${item.fullName}</h3>
          <h4 class="role">${item.role}</h4>
          <p class="bio">${item.bio}</p>
        </div>
      </div>
      `;
    });
  },
};

taskManager.init();
