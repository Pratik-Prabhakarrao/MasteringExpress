const { count } = require("console");
const express = require("express");
const hotelsController = require("./controller/hotelsController");
const app = express();

app.use(express.json());

//Get localhost:3000/api/v1/hotels
app.get("/api/v1/hotels", hotelsController.getAllHotels);

// Post Request(localhost:3000/api/v1/hotels)
app.post("/api/v1/hotels", hotelsController.createHotel);

module.exports = app;
