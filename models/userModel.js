import mongoose from "mongoose";  // Import the mongoose library to interact with MongoDB   

const userSchema = new mongoose.Schema({   // Define a Mongoose schema for the User model
    username: { type: String, required: true },  // Define a username field of type String that is required
    email: { type: String, required: true, unique: true },  // Define an email field of type String that is required and must be unique
    password: { type: String, required: true },  // Define a password field of type String that is required
    isVerified: { type: Boolean, default: false },  // Define an isVerified field of type Boolean that defaults to false
    isLoggedIn: { type: Boolean, default: false },  // Define an isLoggedIn field of type Boolean that defaults to false
    token: { type: String, default: null },  // Define a token field of type String that defaults to null (optional)
    otp: { type: String, default: null },  // Define an otp field of type String (optional)
    otpExpiry: { type: Date, default: null },  // Define an otpExpiry field of type Date (optional)
}, { timestamps: true });  // Enable automatic timestamps for createdAt and updatedAt fields

export const User = mongoose.model('User', userSchema);  // Create and export the User model based on the userSchema, making it available for import in other files (like server.js)