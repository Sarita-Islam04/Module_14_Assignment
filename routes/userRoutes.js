const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

router.get("/user", userController.getUserProfile);

module.exports = router;
