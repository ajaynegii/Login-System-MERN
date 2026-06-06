import mongoose from "mongoose";  // Import the mongoose library to interact with MongoDB
import 'dotenv/config';  // Load environment variables from .env file
const connectDB = async () => {   // Define an asynchronous function to connect to the MongoDB database
    try {
        await mongoose.connect(`${process.env.MONGO_URI}/login-app`);  // Connect to the MongoDB database using the connection string from environment variables and specify the database name as "login-app"
        console.log("MongoDB connected successfully");
    }
    catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1); // Exit the process with failure
    }
}
export default connectDB;  // Export the connectDB function to make it available for import in other files (like server.js)