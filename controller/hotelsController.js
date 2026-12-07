// route handler function for get router
const fs = require("fs");

let hotels = JSON.parse(fs.readFileSync("./data/hotels.json"));

exports.getAllHotels = (req, res) => {
  res.status(200).json({
    status: "success",
    count: hotels.length,
    data: {
      hotels,
    },
  });
};

exports.getHotelById = (req, res) => {
  console.log(req.params);
  res.send("APi called");
};

//create hotel route handler function || the code was used as callback funvtion after the route address as a route handler function
exports.createHotel = (req, res) => {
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
};

// module.exports = { createHotel }; // or we can
