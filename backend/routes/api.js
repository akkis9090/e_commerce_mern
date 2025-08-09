const api = require("express").Router();

api.get("/", (req, res) => {
  res.send("hello");
});

module.exports = api;
