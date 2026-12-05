const app = require("./app");

const port = 3001;
app.listen(port, "localhost", () => {
  console.log("the server is up and running");
});
