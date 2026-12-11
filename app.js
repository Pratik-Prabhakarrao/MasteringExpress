const { count } = require("console");
const express = require("express");
const hotelRouter = require("./routers/hotelsRouters");
const userRouter = this.require("./routers/usersRouter");
const app = express();

//Middleware
const logger = (req, res, next) => {
  console.log(`${req.method}:${req.url}`);
  next();
};

// Using middleware
app.use(express.json());
app.use(logger); // using the middleware
app.use((req, res, next) => {
  req.requestedAt = new Date().toISOString();
  next();
});

//Adding routes for the app
app.use("/api/v1/hotels", hotelRouter);
app.use("/api/v1/users", userRouter);

//Adding routes for the users

module.exports = app;
