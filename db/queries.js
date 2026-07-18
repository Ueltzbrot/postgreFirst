const pool = require("./pool");

async function getAllUsernames() {
  const { rows } = await pool.query("SELECT * FROM usernames");
  return rows;
}

async function insertUsername(username) {
  await pool.query("INSERT INTO usernames (username) VALUES ($1)", [username]);
}

async function getSearchUsername(name){
  if(!name){
    return getAllUsernames();
  }
  const {rows} = await pool.query("Select * from usernames where username ilike $1", [`%${name}%`])
  return rows;

}


async function deleteUser() {
  await pool.query("Truncate usernames");
}

module.exports = {
  getAllUsernames,
  insertUsername,
  getSearchUsername,
  deleteUser,
};
