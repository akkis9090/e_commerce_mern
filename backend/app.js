const express = require("express");
const app = express();
const dotenv = require("dotenv");
dotenv.config();

const apiRouter = require("./routes/api");

app.use("/api", apiRouter);
let port = 5000;
// let port = 5000;
app.listen(port, () => {
  console.log(`Runing Server On http://localhost:${port}`);
});
