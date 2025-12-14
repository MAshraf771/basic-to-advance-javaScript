function getProfile(username, cb) {
  console.log("fetching profile...");
  setTimeout(() => {
    cb({ _id: 123, username, age: 17, gmail: "ashrafP05@gmail.com" });
  }, 1000);
}
function getPost(id, cb) {
  console.log("fetching post...");
  setTimeout(() => {
    cb({ _id: id, post: ["hey", "hello", "khan"] });
  }, 1000);
}

function getSavedPost(id, cb) {
  setTimeout(() => {
    console.log("fetching saved post...");
    cb({ id: id, savedPost: [1, 3, 2, 5] });
  }, 1000);
}
getProfile("ashraf", (data) => {
  console.log(data);
  getPost(data._id, function (post) {
    console.log(post);
    getSavedPost(data._id, function (saved) {
      console.log(saved);
    });
  });
});
