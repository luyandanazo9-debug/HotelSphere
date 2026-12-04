const express = require("express");
const router = express.Router();

const hotelController = require("../controllers/hotelController");

router.post("/register", hotelController.registerHotel);

module.exports = router;