const { count } = require("console");
const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());

let hotels = JSON.parse(fs.readFileSync("./data/hotels.json"));

//Get localhost:3000/api/v1/hotels
app.get("/api/v1/hotels", (req, res) => {
  res.status(200).json({
    status: "success",
    count: hotels.length,
    data: {
      hotels,
    },
  });
});

// Post Request(localhost:3000/api/v1/hotels)
app.post("/api/v1/hotels", (req, res) => {
  console.log(req.body);
  res.send("Created");
});

module.exports = app;
