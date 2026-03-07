const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from my app, new version");
});

module.exports = app;