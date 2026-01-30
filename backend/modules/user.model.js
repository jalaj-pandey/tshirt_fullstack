const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const RegisterUserSchema = mongoose.Schema(
    {
        username: {
            type: String,
            required: [true, "Username is required"],
            unique: true, // Ensures usernames are unique
            trim: true,   // Removes extra whitespace
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true, // Ensures emails are unique
            trim: true,
            match: [
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 
                "Please enter a valid email address"
            ],
        },
        contactNo: {
            type: Number,
            required: [true, "Mobile Number is required"],
            unique: true, // Ensures usernames are unique
            trim: true,   // Removes extra whitespace
        },
        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: [6, "Password must be at least 6 characters long"], // Minimum password length
        },
        role:{
            type: mongoose.Schema.Types.ObjectId, ref: 'Role'
        },
        profileimage:{
            type: String, // Path to the uploaded image file
            default: null, // Optional
        },
        otp: {
            type: Number, // The OTP will be a 6-digit number
            default: null, // Default value is null
        },
        otpExpiry: {
            type: Date, // Stores the expiration timestamp
            default: null, // Default value is null
        },
        isActive: {
            type: Boolean, // Stores the expiration timestamp
            default: true, // Default value is null
        },
    },
    {
        timestamps: true, // Adds createdAt and updatedAt fields automatically
    }
);

const RegisterUser = mongoose.model('User', RegisterUserSchema);
module.exports = RegisterUser;
