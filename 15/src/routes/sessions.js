import generateUsers, { decrypt } from "../utils.js";

export default (app) => {
  const users = generateUsers();

  // BEGIN (write your solution here)
  app.get("/sessions/new", (req, res) => {
    return res.view("src/views/sessions/new");
  });

  app.post("/sessions", (req, res) => {
    const { username, password } = req.body;
    const user = users.find((u) => u.username === username);

    if (!user || !password || decrypt(user.password) !== password) {
      return res.view("src/views/sessions/new", {
        error: "Wrong username or password",
      });
    }

    req.session.username = user.username;
    return res.redirect("/");
  });

  app.post("/sessions/delete", (req, res) => {
    req.session.username = null;
    return res.redirect("/");
  });
  // END
};