// route handler function for get router
const { fail } = require("assert");
const fs = require("fs");

let hotels = JSON.parse(fs.readFileSync("./data/hotels.json"));

// creating single middleware which check if the
exports.checkHotelExists = (req, res, next, value, name) => {
  const hotel = hotels.find((hotel) => hotel.id == +value);

  if (!hotel) {
    return res.status(404).json({
      status: fail,
      message: `the hotel with ID ${value} dosen't exist`,
    });
  }
  next();
};

// creating middleware to check if the req body is valid while we receive the create request
exports.validatePostBody = (req, res, next) => {
  const body = req.body;
  if (!body) {
    return res.status(400).json({
      status: "fail",
      message: "request does not contain body ",
    });
  }
  if (!body.name || !body.city || !body.price) {
    return res.status(400).json({
      status: "fail",
      message: "request body does not contain the valid hotel object",
    });
  }
  next();
};

exports.getAll = (req, res) => {
  res.status(200).json({
    status: "success",
    count: hotels.length,
    data: {
      hotels,
    },
  });
};

//get Hotel by Id or route parameter
exports.getById = (req, res) => {
  const id = +req.params.id;
  const hotel = hotels.find((el) => el.id == id);

  res.status(200).json({
    status: "success",
    requestTime: req.requestedAt,
    data: {
      hotel,
    },
  });
};

//create hotel route handler function || the code was used as callback funvtion after the route address as a route handler function
exports.create = (req, res) => {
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

//PATCH : upadtingh the exiting hotel
exports.update = (req, res) => {
  const id = +req.params.id;
  const hotelToUpdate = hotels.find((hotel) => hotel.id == id); //isolating the hotel object whose route parameter appeared

  const body = req.body; // this is the hotel object sent by user
  const index = hotels.indexOf(hotelToUpdate); // pick the index of hotel to be updated
  const updatedHotel = Object.assign(hotelToUpdate, body); // common value from second object will be overwriten in the first object

  hotels[index] = updatedHotel; //update the local copy of the hotel and ltter write this updated copy to the db

  fs.writeFile("./data/hotels.json", JSON.stringify(hotels), () => {
    res.status(200).json({
      status: "success",
      data: {
        hotel: updatedHotel, // this is just a response per say and not actual update operation
      },
    });
  });
};

//DELETE : Deleting the hotel based on the hotel ID
exports.delete = (req, res) => {
  const id = +req.params.id;
  const hotelToDelete = hotels.find((hotel) => hotel.id == id); // need this because we are sending it in the data

  const index = hotels.indexOf(hotelToDelete);

  hotels.splice(index, 1); // delete from the local copy

  fs.writeFile("./data/hotels.json", JSON.stringify(hotels), () => {
    res.status(204).json({
      status: "success",
      data: {
        hotel: hotelToDelete,
      },
    });
  });
};
// module.exports = { createHotel }; // or we can
