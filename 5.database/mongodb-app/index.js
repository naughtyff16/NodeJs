const express = require("express");
const db = require("./db");
const app = express();
const userRoutes = require("./routes/users");

app.use(express.json());
// User routes
app.use("/api/users", userRoutes);

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
