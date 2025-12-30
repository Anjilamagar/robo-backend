import express from 'express'
import connectdb from './config/db.js';
import authroutes from './routes/authroutes.js'
import otpRoutes from './routes/otpRoutes.js'
import seedAdmin from './AdminSeed.js';
import { configDotenv } from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';


// const express = require("express");
// const cors = require("cors");
// const connectDB = require("./config/db");
// const authRoutes = require("./routes/authRoutes");

const app = express();
configDotenv()

app.use(express.json());

// Connect to database
connectdb();

// Enable CORS for frontend requests
app.use(cors());

// Seed admin user when database connection is established
mongoose.connection.once("open", () => {
    console.log("Database connected, seeding admin...");
    seedAdmin();
});



// app.use("/api/auth", authRoutes);




// const express = require("express");
// const cors = require("cors");
// const connectDB = require("./config/db");
// const authRoutes = require("./routes/authRoutes");

// const app = express();

// app.use(cors());
// app.use(express.json());

// connectDB();

// mongoose.connection.once("open", () => {
//     seedAdmin();
// });



app.use("/auth", authroutes);
app.use("/otp", otpRoutes);
// app.use("/product", productRoutes)

app.listen(5000, () => {
    console.log("Server running on port 5000")
})

