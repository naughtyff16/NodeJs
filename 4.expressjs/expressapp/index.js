const express = require("express");

const app = express();

app.use((req, res, next) => {
  console.log(`${req.method} request for '${req.url}'`);
  next();
});

app.get("/", (req, res) => {
  res.status(200).send("Welcome to the Express App!");
});
app.post("/", (req, res) => {
  res.status(200).send("This is a POST request!");
});

app.use((req, res, next) => {
  res.status(404).send("404 Page Not Found!");
});

app.listen(5000, () => {
  console.log("Server is running on http://localhost:5000");
});
