class User {
  constructor(id, username, password, email) {
    this.id = id;
    this.username = username;
    this.password = password;
    this.email = email;
  }
}
class Admin extends User {
  constructor(id, username, password, email, userId) {
    super(id, username, password, email);
    this.userId = userId;
    this.role = "Admin";
  }
}
let s1 = new User(2, "ashraf", "khan123", "muhammad@gmail.com");
let s2 = new Admin(23, "ashraf", "khan123", "muhammad@gmail.com", "ashraf_123");
