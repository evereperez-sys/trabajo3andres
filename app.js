const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from my api!");
});

module.exports = app;