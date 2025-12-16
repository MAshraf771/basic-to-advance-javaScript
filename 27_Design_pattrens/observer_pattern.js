class YouTubeChannel {
  constructor() {
    this.subscribers = [];
  }
  subscribe(user) {
    this.subscribers.push(user);
    user.update(`${user.name} subscribe the channel`);
  }
  UnSubscribe(user) {
    this.subscribers = this.subscribers.filter((sub) => sub !== user);
    user.update(`${user.name} Unsubscribe the channel`);
  }
  notify(message) {
    this.subscribers.forEach((sub) => sub.update(message));
  }
}
class User {
  constructor(name) {
    this.name = name;
  }
  update(data) {
    console.log(`${this.name} : ${data}`);
  }
}

let coding = new YouTubeChannel();
let us1 = new User("ashraf");
let us2 = new User("khan");

coding.subscribe(us1);
coding.subscribe(us2);

// coding.notify("typescript course lunch 2026");

console.log(YouTubeChannel);
