const { count } = require("console");
const express = require("express");
const hotelsController = require("./controller/hotelsController");
const app = express();

app.use(express.json());

//Mounting routes in experss

const hotelRouter = express.Router(); // create a route on the hotel router
//it returns middleware

//Route chaining
hotelRouter
  .route("/")
  .get(hotelsController.getAll)
  .post(hotelsController.create);

hotelRouter
  .route("/:id")
  .get(hotelsController.getById)
  .patch(hotelsController.update)
  .delete(hotelsController.delete);

app.use("/api/v1/hotels", hotelRouter);

module.exports = app;
