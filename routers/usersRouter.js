const experss = require("express");

const usersRouter = experss.Router();

// Creation of params middleware
const paramMiddleware = (req, res, next, value, name) => {
  console.log("ID Route parameter Value: " + value);
  next();
};

//Using params middleware
usersRouter.param("id", paramMiddleware);
usersRouter.param("name", paramMiddleware);

usersRouter.get("/", (req, res) => {
  res.send("Sending all users");
});

usersRouter.get("/:id/:name", (req, res) => {
  res.send("sending user with ID :" + req.params.id);
});

module.exports = usersRouter;
