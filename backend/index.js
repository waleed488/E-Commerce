import { v2 as cloudinary } from "cloudinary";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import Shoproutes from "./routes/Authroute.js";
import OrderRouter from "./routes/Orderroute.js";
import Productroute from "./routes/Productroute.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", Shoproutes);
app.use('/api/products', Productroute);
app.use('/api/orders', OrderRouter);

  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });

mongoose.connect(process.env.MONGO_URL)
.then(() => {
    console.log("✅ Connected to MongoDB");

    app.listen(process.env.PORT || 5000, () => {
        console.log("Server is running on port " + (process.env.PORT || 5000));
    });
})
.catch((err) => {
    console.log("MongoDB connection error:", err);
});