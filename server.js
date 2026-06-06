import express from 'express';
import 'dotenv/config';     // load environment variables from .env file
import connectDB from './database/db.js';  // import the function to connect to the database

const app = express();      // create an instance(object) of express

const PORT = process.env.PORT || 3000;      // get the port from environment variables or use 3000 as default

app.listen(PORT,()=>{       // start the server and listen on the specified port
    connectDB();          // call the function to connect to the database
    console.log(`Server is running on port ${PORT}`);
})