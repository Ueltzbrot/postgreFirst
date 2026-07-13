const db = require("../db/queries");

async function createUsernameGet(req, res) {
    res.render("form", { title: "New User" });
}

async function createUsernamePost(req, res) {
  const { username } = req.body;
  await db.insertUsername(username);
  res.redirect("/");
}

module.exports = {
    createUsernameGet,
    createUsernamePost
};

