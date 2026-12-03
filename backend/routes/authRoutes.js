const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser
} = require("../controller/authController");

const authMiddleware = require("../middleware/authmiddleware");

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/me", authMiddleware, (req, res) => {
  res.status(200).json({
    message: "User authenticated",
    user: req.user
  });
});

module.exports = router;