let img = document.querySelectorAll("img");

let observer = new IntersectionObserver(
  function (entries, observer) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        let img = entry.target;
        img.classList.add("loaded");
        img.src = img.dataset.src;
        observer.observe(img);
      }
    });
  },
  {
    root: null,
    threshold: 0.1,
  }
);
img.forEach((img) => {
  observer.observe(img);
});
