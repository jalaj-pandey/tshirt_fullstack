const express = require("express");
const { loginUser, registerUser, sendLoginOtp, verifyLoginOtp} = require("../controllers/auth.controller");
// const authenticateToken = require("../middleware/authMiddleware");
// const { sendOtp, validateOTP, resetPasswordAfterValidOTP } = require("../controllers/password.controller");


const router = express.Router();

router.post("/login", loginUser);
router.post("/sendotp", sendLoginOtp);
router.post("/submitotp", verifyLoginOtp);
router.post("/register", registerUser);
// router.get("/profile",authenticateToken, userProfile);
// router.put("/update/:userId",authenticateToken, updateUser);


// router.post("/sendotp", sendOtp);
// router.post("/validateotp", validateOTP);

// router.put("/reset-password", resetPasswordAfterValidOTP);

module.exports = router;
