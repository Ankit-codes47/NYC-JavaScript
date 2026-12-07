const express = require("express");

const app = express(); // create server instance

app.get("/", (req, res) => {
  res.send("hello world"); // send response to client
});

app.get("/home", (req, res) => {
  res.send("welcome home"); // send response to client
});

app.listen(3000); // start server on port 3000


//! API = Rules + Protocol
//protocol = http / https