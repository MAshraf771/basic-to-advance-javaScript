let cardContainer = document.querySelector(".card-container");
let input = document.querySelector("input");
let user = [
  {
    name: "amish",
    pic: "../img/01be94b0b5bf03a50b5d6c4bfec78063.jpg",
    bio: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod",
  },
  {
    name: "khan",
    pic: "../img/01be94b0b5bf03a50b5d6c4bfec78063.jpg",
    bio: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod",
  },
  {
    name: "haleem",
    pic: "../img/01be94b0b5bf03a50b5d6c4bfec78063.jpg",
    bio: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod",
  },
  {
    name: "ashraf",
    pic: "../img/01be94b0b5bf03a50b5d6c4bfec78063.jpg",
    bio: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod",
  },
];

function showAll(user) {
  user.forEach((item) => {
    console.log(item);

    cardContainer.innerHTML += `<div class="card">
        <div class="card-header">
          <img src="${item.pic}" alt="">
        </div>
        <div class="card-body">
          <h3>${item.name}</h3>
          <p>${item.bio}</p>
        </div>`;
  });
}
showAll(user);

input.addEventListener("input", (edx) => {
  let newElem = user.filter((data) => {
    return data.name.startsWith(input.value);
  });
  cardContainer.innerHTML = "";

  showAll(newElem);
});
