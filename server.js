import express from 'express'
import connectdb from './config/db.js';
import authroutes from './routes/authroutes.js'
import { configDotenv } from 'dotenv';
import seedAdmin from './AdminSeed.js';
import { isLoggedIn } from './middleware/isLoggedIn.js';
// import cors from 'cors'
import productRoutes from './routes/productRoutes.js'
import cors from 'cors'

import cartRoute from './routes/cartroute.js'
// const express = require("express");
// const cors = require("cors");
// const connectDB = require("./config/db");
// const authRoutes = require("./routes/authRoutes");

const app = express();
configDotenv()

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));


app.use(express.json());

connectdb();

// app.use("/api/auth", authRoutes);




// const express = require("express");
// const cors = require("cors");
// const connectDB = require("./config/db");
// const authRoutes = require("./routes/authRoutes");

// const app = express();

// app.use(cors());
app.use(cors())
// app.use(express.json());

// connectDB();

// mongoose.connection.once("open", () => {
//     seedAdmin();
// });

app.use("/auth", authroutes);
app.use("/product", productRoutes)
app.use("/cart", isLoggedIn, cartRoute)

app.listen(5000, () => {
    console.log("Server running on port 5000")
})

