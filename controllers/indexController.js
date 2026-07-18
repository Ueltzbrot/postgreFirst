const db = require("../db/queries");


async function getUser(req, res) {
  const usernames = await db.getAllUsernames();
  res.render("index", {title: "hallo", users: usernames})
  //res.send("Usernames: " + usernames.map(user => user.username).join(", "));
}

async function searchUser(req, res){
  const usernamesSearched = await db.getSearchUsername(req.query.search);
  res.render("index", {title: "hallo", users: usernamesSearched})
}

async function deleteUser(req, res){
  const usernamesSearched = await db.deleteUser();
  res.render("index", {title: "hallo", users: []})
}

module.exports = {
  getUser,
  searchUser,
  deleteUser,
};