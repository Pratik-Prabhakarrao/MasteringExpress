const express = require("express");
const hotelsController = require("./../controller/hotelsController");

//Mounting routes in experss

const hotelRouter = express.Router(); // create a route on the hotel router
//it returns middleware

hotelRouter.param("id", hotelsController.checkHotelExists);

//Route chaining
hotelRouter
  .route("/")
  .get(hotelsController.getAll)
  .post(hotelsController.validatePostBody, hotelsController.create);

hotelRouter
  .route("/:id")
  .get(hotelsController.getById)
  .patch(hotelsController.update)
  .delete(hotelsController.delete);

module.exports = hotelRouter;
