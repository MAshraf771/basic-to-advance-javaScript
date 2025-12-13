let form = document.querySelector("form");
let fullName = document.querySelector("#name");
let role = document.querySelector("#role");
let bio = document.querySelector("#bio");
let url = document.querySelector("#url");
let cardContainer = document.querySelector(".card-container");

class Mini_project {
  User = [];
  init() {
    form.addEventListener("submit", this.submitFun.bind(this));
  }
  submitFun(edx) {
    edx.preventDefault();
    this.addUser();
    form.reset();
    this.User.length = "";
  }
  addUser() {
    this.User.push({
      fullName: fullName.value,
      role: role.value,
      bio: bio.value,
      url: url.value,
    });
    this.RenderUi();
  }
  RenderUi() {
    this.User.forEach((item) => {
      cardContainer.innerHTML += `
        <div class="card" title="double click to remove" >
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
    this.removeItem();
  }

  removeItem() {
    let card = document.querySelectorAll(".card");
    console.log(card);

    card.forEach((item) => {
      item.addEventListener("dblclick", function (edx) {
        edx.target.remove();
      });
    });
  }
}
let us1 = new Mini_project();
us1.init();
