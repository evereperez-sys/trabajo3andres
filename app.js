const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from my app");
});

app.listen(3000, "0.0.0.0",() => {
  console.log("Sever's running on port 3000");
});