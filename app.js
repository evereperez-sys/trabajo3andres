const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from my api, It's got a new version");
});

module.exports = app;