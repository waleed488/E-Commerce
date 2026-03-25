import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
import fs from "fs";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import Product from "../modals/Product.js";

dotenv.config({ path: "../.env" });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ← Cloudinary config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// ← map each product name → image file names
// (copied from your assets.js)
const productImageMap = [
  { name: "Women Round Neck Cotton Top",           images: ["p_img1.png"] },
  { name: "Men Round Neck Pure Cotton T-shirt",    images: ["p_img2_1.png", "p_img2_2.png", "p_img2_3.png", "p_img2_4.png"] },
  { name: "Girls Round Neck Cotton Top",           images: ["p_img3.png"] },
  { name: "Men Round Neck Pure Cotton T-shirt",    images: ["p_img4.png"] },
  { name: "Women Round Neck Cotton Top",           images: ["p_img5.png"] },
  { name: "Girls Round Neck Cotton Top",           images: ["p_img6.png"] },
  { name: "Men Tapered Fit Flat-Front Trousers",   images: ["p_img7.png"] },
  { name: "Men Round Neck Pure Cotton T-shirt",    images: ["p_img8.png"] },
  { name: "Girls Round Neck Cotton Top",           images: ["p_img9.png"] },
  { name: "Men Tapered Fit Flat-Front Trousers",   images: ["p_img10.png"] },
  { name: "Men Round Neck Pure Cotton T-shirt",    images: ["p_img11.png"] },
  { name: "Men Round Neck Pure Cotton T-shirt",    images: ["p_img12.png"] },
  { name: "Women Round Neck Cotton Top",           images: ["p_img13.png"] },
  { name: "Boy Round Neck Pure Cotton T-shirt",    images: ["p_img14.png"] },
  { name: "Men Tapered Fit Flat-Front Trousers",   images: ["p_img15.png"] },
  { name: "Girls Round Neck Cotton Top",           images: ["p_img16.png"] },
  { name: "Men Tapered Fit Flat-Front Trousers",   images: ["p_img17.png"] },
  { name: "Boy Round Neck Pure Cotton T-shirt",    images: ["p_img18.png"] },
  { name: "Boy Round Neck Pure Cotton T-shirt",    images: ["p_img19.png"] },
  { name: "Women Palazzo Pants with Waist Belt",   images: ["p_img20.png"] },
  { name: "Women Zip-Front Relaxed Fit Jacket",    images: ["p_img21.png"] },
  { name: "Women Palazzo Pants with Waist Belt",   images: ["p_img22.png"] },
  { name: "Boy Round Neck Pure Cotton T-shirt",    images: ["p_img23.png"] },
  { name: "Boy Round Neck Pure Cotton T-shirt",    images: ["p_img24.png"] },
  { name: "Girls Round Neck Cotton Top",           images: ["p_img25.png"] },
  { name: "Women Zip-Front Relaxed Fit Jacket",    images: ["p_img26.png"] },
  { name: "Girls Round Neck Cotton Top",           images: ["p_img27.png"] },
  { name: "Men Slim Fit Relaxed Denim Jacket",     images: ["p_img28.png"] },
  { name: "Women Round Neck Cotton Top",           images: ["p_img29.png"] },
  { name: "Girls Round Neck Cotton Top",           images: ["p_img30.png"] },
  { name: "Men Round Neck Pure Cotton T-shirt",    images: ["p_img31.png"] },
  { name: "Men Round Neck Pure Cotton T-shirt",    images: ["p_img32.png"] },
  { name: "Girls Round Neck Cotton Top",           images: ["p_img33.png"] },
  { name: "Women Round Neck Cotton Top",           images: ["p_img34.png"] },
  { name: "Women Zip-Front Relaxed Fit Jacket",    images: ["p_img35.png"] },
  { name: "Women Zip-Front Relaxed Fit Jacket",    images: ["p_img36.png"] },
  { name: "Women Round Neck Cotton Top",           images: ["p_img37.png"] },
  { name: "Men Round Neck Pure Cotton T-shirt",    images: ["p_img38.png"] },
  { name: "Men Printed Plain Cotton Shirt",        images: ["p_img39.png"] },
  { name: "Men Slim Fit Relaxed Denim Jacket",     images: ["p_img40.png"] },
  { name: "Men Round Neck Pure Cotton T-shirt",    images: ["p_img41.png"] },
  { name: "Boy Round Neck Pure Cotton T-shirt",    images: ["p_img42.png"] },
  { name: "Kid Tapered Slim Fit Trouser",          images: ["p_img43.png"] },
  { name: "Women Zip-Front Relaxed Fit Jacket",    images: ["p_img44.png"] },
  { name: "Men Slim Fit Relaxed Denim Jacket",     images: ["p_img45.png"] },
  { name: "Men Slim Fit Relaxed Denim Jacket",     images: ["p_img46.png"] },
  { name: "Kid Tapered Slim Fit Trouser",          images: ["p_img47.png"] },
  { name: "Men Slim Fit Relaxed Denim Jacket",     images: ["p_img48.png"] },
  { name: "Kid Tapered Slim Fit Trouser",          images: ["p_img49.png"] },
  { name: "Kid Tapered Slim Fit Trouser",          images: ["p_img50.png"] },
  { name: "Women Zip-Front Relaxed Fit Jacket",    images: ["p_img51.png"] },
  { name: "Men Slim Fit Relaxed Denim Jacket",     images: ["p_img52.png"] },
];

const uploadImage = async (filename) => {
const filePath = path.join(__dirname, "frontend_assets", filename);
  if (!fs.existsSync(filePath)) {
    console.log(`❌ File not found: ${filename}`);
    return null;
  }
  const result = await cloudinary.uploader.upload(filePath, {
    folder: "products",
  });
  return result.secure_url;
};

const run = async () => {
  await mongoose.connect(process.env.MONGO_URL);
  console.log("✅ Connected to MongoDB");

  const dbProducts = await Product.find();
  console.log(`📦 Found ${dbProducts.length} products in DB`);

  // track index per name since same name appears multiple times
  const nameCounter = {};

  for (const dbProduct of dbProducts) {
    const name = dbProduct.name;
    nameCounter[name] = (nameCounter[name] || 0);
    const index = nameCounter[name];
    nameCounter[name]++;

    // find matching entry in map
    const matches = productImageMap.filter((p) => p.name === name);
    const match = matches[index];

    if (!match) {
      console.log(`⚠️  No image mapping found for: ${name} (index ${index})`);
      continue;
    }

    // upload all images for this product
    const urls = [];
    for (const imgFile of match.images) {
      const url = await uploadImage(imgFile);
      if (url) urls.push(url);
    }

    if (urls.length > 0) {
      await Product.findByIdAndUpdate(dbProduct._id, { image: urls });
      console.log(`✅ Updated: ${name} → ${urls.length} image(s)`);
    }
  }

  console.log("🎉 All products updated!");
  mongoose.disconnect();
};

run().catch((err) => {
  console.error("Script failed:", err);
  mongoose.disconnect();
});