const { count } = require("console");
const express = require("express");
const hotelsController = require("./controller/hotelsController");
const app = express();

app.use(express.json());

//Get localhost:3000/api/v1/hotels
app.get("/api/v1/hotels", hotelsController.getAllHotels);

//Get localhost:3000/api/v1/hotels:id  with routes parameter
app.get("/api/v1/hotels/:id{/:name}", hotelsController.getHotelById);

// Post Request(localhost:3000/api/v1/hotels)
app.post("/api/v1/hotels", hotelsController.createHotel);

// Patch: Request(localhost:3000/api/v1/hotels/:id)
app.patch("/api/v1/hotels/:id", hotelsController.updateHotel);

//DELETE:Request(localhost:3000/api/v1/hotels/:id)
app.delete("/api/v1/hotels/:id", hotelsController.deleteHotel);

module.exports = app;
