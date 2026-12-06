const { count } = require("console");
const express = require("express");
const fs = require("fs");
const app = express();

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

module.exports = app;
