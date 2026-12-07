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
  const newId = hotels[hotels.length - 1].id + 1; // calculating new Id
  const newHotel = Object.assign({ id: newId }, req.body); // creating a new object with name newhotel and addign a calculated id
  hotels.push(newHotel); // pushing newly created hotel object to already locaclly stored hotels array containg json object

  fs.writeFile("./data/hotels.json", JSON.stringify(hotels), () => {
    //writing the locally updated hotel to the actual json file
    res.status(201).json({
      status: "success",
      data: {
        hotel: newHotel,
      },
    });
  });
});

module.exports = app;
