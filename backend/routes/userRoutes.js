
const express = require("express");
const router = express.Router();

const {
  getUsers,
  registerUser
} = require("../controller/userController");

router.get("/", getUsers);
router.post("/register", registerUser);

module.exports = router;
