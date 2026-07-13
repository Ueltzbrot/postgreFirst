const { Pool } = require("pg");

// All of the following properties should be read from environment variables
// We're hardcoding them here for simplicity
/* module.exports = new Pool({
  host: "localhost", // or wherever the db is hosted
  user: "postgres",
  database: "top_users",
  password: "",
  port: 5432 // The default port
}); */

// Again, this should be read from an environment variable
module.exports = new Pool({
  connectionString: "postgresql://niklasultzhofer:SommernachtUeltz8%21@localhost:5432/top_users"
});
