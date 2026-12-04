const express = require("express");
const router = express.Router();

const emailController = require("../controllers/emailController");

router.post("/test-email", emailController.sendTestEmail);

router.post("/send-room-key", emailController.sendRoomKey);

module.exports = router;