import express from 'express'
import connectdb from './config/db.js';
import {configDotenv} from 'dotenv';
import authroutes from './routes/authroutes.js'
import contactroutes from './routes/contactroutes.js'
import cors from 'cors'
import productRoutes from './routes/productRoutes.js'
import cartRoutes from './routes/cartRoutes.js'
import seedAdmin from './AdminSeed.js';


const app = express();
app.use(cors());
configDotenv()



app.use(express.json());





connectdb();


app.use("/auth", authroutes);
app.use("/product", productRoutes)
app.use('/cart',cartRoutes)


app.use("/contact",contactroutes)
app.listen(5000, () => {
    console.log("Server running on port 5000")
})

