const express = require("express");
const router = express.Router();
const signup = require("../controllers/authControllers/signup");
const login = require("../controllers/authControllers/login");
const verifyOtp = require("../controllers/authControllers/verifyOtp");
const resendOtp = require("../controllers/authControllers/resendOtp");

router.post("/signup", signup);
router.post("/login", login);
router.post("/verify", verifyOtp);
router.post("/resend-otp", resendOtp);

module.exports = router;


