function createToster(config) {
  return (innerTexts) => {
    let elem = document.createElement("div");
    elem.classList.add("toster");
    elem.style.top = `${config.positionY === "top" ? "2%" : "90%"}`;
    elem.style.right = `${config.positionX === "right" ? "3%" : "74%"}`;
    elem.style.backgroundColor = `${
      config.theme === "dark"
        ? "  background-color: rgb(56, 54, 54)"
        : "  background-color: rgb(56, 54, 54);"
    }`;
    elem.textContent =
      innerTexts + ` ${config.positionY} and ${config.positionX}`;
    document.body.appendChild(elem);
    setTimeout(() => {
      document.body.removeChild(elem);
    }, config.duration * 1000);
  };
}
let toaster = createToster({
  positionY: "top",
  positionX: "left",
  duration: 3,
  theme: "light",
});
let toaster2 = createToster({
  positionY: "bottom",
  positionX: "left",
  duration: 3,
  theme: "light",
});

toaster("this is toster notification from");
toaster2("this is toster");
