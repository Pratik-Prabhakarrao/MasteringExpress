const { count } = require("console");
const express = require("express");
const hotelRouter = require("./routers/hotelsRouters");
const app = express();

// Using middleware
app.use(express.json());

//Adding routes for the app
app.use("/api/v1/hotels", hotelRouter);

module.exports = app;
