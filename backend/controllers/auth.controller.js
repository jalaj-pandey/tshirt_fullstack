const User = require("../modules/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.sendLoginOtp = async (req, res) => {

  try {
    const { contactNo } = req.body;

    if (!contactNo) {
      return res.status(400).json({
        success: false,
        message: "Contact number is required.",
      });
    }

    const user = await User.findOne({ contactNo }).populate("role");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const message = `TShirt Project : Your OTP for Login is: ${otp}`;

    const apiKey =
      "f7KOIPhail80BJnApejRXHb61vcFQLU3GqskmxDC9WwzuNgtEVjwXZ2Uz9GQ50rF4Y3DkoecfgVNHnOl"; // Replace with your Fast2SMS API key

    const sendData = {
      sender_id: "FSTSMS",
      route: "q",
      message: message,
      language: "english",
      flash: 0,
      numbers: contactNo,
    }

    const response = await fetch(
      "https://www.fast2sms.com/dev/bulkV2",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: apiKey,
        },
        body: JSON.stringify(sendData),
      }
    );

    const data = await response.json();

    if (data) {

      user.otp = otp;
      user.otpExpiry = Date.now() + 10 * 60 * 1000; // OTP valid for 10 minutes
      await user.save();

      res.status(200).json({
        status: true,
        message: "OTP sent successfully",
      });
    } else {
      res.status(400).json({
        status: false,
        message: "Failed to send OTP",
      });
    }
  } catch (error) {
    console.error("Error sending OTP:", error.message);
    res.status(500).json({ status: false, message: "Server Error" });
  }
};


exports.verifyLoginOtp = async (req, res) => {
  try {
    const { contactNo, otp } = req.body;

    if (!otp) {
      return res.status(400).json({
        success: false,
        message: "Contact number and OTP are required",
      });
    }

    const user = await User.findOne({ contactNo }).populate("role");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.otp !== otp || !user.otpExpiry || user.otpExpiry < Date.now()) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired OTP",
      });
    }

    // Clear OTP after successful login
    user.otp = null;
    user.otpExpiry = null;
    await user.save();

    // Generate JWT
    const token = jwt.sign(
      { _id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        token,
        user,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "OTP verification failed",
    });
  }
};


exports.loginUser = async (request, response) => {
  try {
    const { contactNo } = request.body;

    // Validate input
    if (!contactNo) {
      return response.status(400).json({
        success: false,
        message: "Contact number is required.",
      });
    }

    // Find the user by contactNo OR username
    const user = await User.findOne({ contactNo: contactNo }).populate("role");

    if (!user) {
      return response.status(404).json({
        success: false,
        message: "User not found. Please check your email or username and try again.",
      });
    }

    // Create a JWT token
    const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET);

    // Respond with the token and user details
    response.status(200).json({
      success: true,
      message: "Login successful!",
      data: {
        token,
        user,
      },
    });
  } catch (error) {
    console.error("Error during user login:", error.message);

    response.status(500).json({
      success: false,
      message: "Failed to log in. Please try again later.",
      error: error.message,
    });
  }
};

exports.registerUser = async (request, response) => {
  const { email, password, contactNo, username, role } = request.body;

  const contactNoRegex = /^\d{10}$/;
  if (!contactNoRegex.test(contactNo)) {
    return response.status(400).json({
      success: false,
      message: "Contact number must be exactly 10 digits.",
    });
  }
  try {
    // Check if email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return response.status(400).json({
        success: false,
        message: "Email already exists. Please use a different email.",
      });
    }

    const hashedPassword = await bcrypt.hash(password.trim(), 10);

    // Create new User
    const register = await User.create({
      email,
      password: hashedPassword,
      contactNo,
      username,
      role
    });

    response.status(201).json({
      success: true,
      message: "User registered successfully!",
      data: register,
    });
  } catch (error) {
    console.error("Error during user registration:", error.message);

    response.status(500).json({
      success: false,
      message: "Failed to register user. Please try again later.",
      error: error.message,
    });
  }
};