const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from my api, changing version!");
});

module.exports = app;