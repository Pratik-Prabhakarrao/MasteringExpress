const { count } = require("console");
const express = require("express");
const hotelsController = require("./controller/hotelsController");
const app = express();

app.use(express.json());

//Get localhost:3000/api/v1/hotels
app.get("/api/v1/hotels", hotelsController.getAll);

//Get localhost:3000/api/v1/hotels:id  with routes parameter
app.get("/api/v1/hotels/:id{/:name}", hotelsController.getById);

// Post Request(localhost:3000/api/v1/hotels)
app.post("/api/v1/hotels", hotelsController.create);

// Patch: Request(localhost:3000/api/v1/hotels/:id)
app.patch("/api/v1/hotels/:id", hotelsController.update);

//DELETE:Request(localhost:3000/api/v1/hotels/:id)
app.delete("/api/v1/hotels/:id", hotelsController.delete);

//Route chaining
app
  .route("/api/v1/hotels")
  .get(hotelsController.getAll)
  .post(hotelsController.create);

app
  .route("/api/v1/hotels/:id")
  .get(hotelsController.getById)
  .patch(hotelsController.update)
  .delete(hotelsController.delete);

module.exports = app;
