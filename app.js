const express = require("express");
const app = express();
const path = require("node:path");
const assetsPath = path.join(__dirname, "public");
const {newRouter} = require("./routes/newRouter");
const {indexRouter} = require("./routes/indexRouter");

const port = process.env.PORT || 3000;
const {body, validationResult} = require("express-validator");
app.use(express.static(assetsPath));
app.use(express.urlencoded({ extended: false }));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use("/", require("./routes/indexRouter"));
app.use("/index/search", require("./routes/indexRouter"));
app.use("/new", require("./routes/newRouter"));



// error handling middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send(err);
});

app.listen(port, (error) => {
  // This is important!
  // Without this, any startup errors will silently fail
  // instead of giving you a helpful error message.
  if (error) {
    throw error;
  }
  console.log(`My first Express app - listening on port ${port}!`);
});
