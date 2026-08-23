// // import { v2 as cloudinary } from "cloudinary";
// // import cors from "cors";
// // import dotenv from "dotenv";
// // import express from "express";
// // import mongoose from "mongoose";
// // import Shoproutes from "./routes/Authroute.js";
// // import OrderRouter from "./routes/Orderroute.js";
// // import Productroute from "./routes/Productroute.js";
// // import bcrypt from "bcryptjs";
// // import User from "./modals/User.js";

// // dotenv.config();

// // const app = express();

// // const frontendUrl = (process.env.FRONTEND_URL || 'http://localhost:5173').replace(/\/+$/, '');

// // const allowedOrigins = [
// //   'https://e-commerce-z5yl.vercel.app',
// //   frontendUrl,
// //   'http://localhost:5173'
// // ];

// // const corsOptions = {
// //   origin: function (origin, callback) {
// //     if (!origin || allowedOrigins.includes(origin)) {
// //       callback(null, true);
// //     } else {
// //       callback(null, true);
// //     }
// //   },
// //   credentials: true,
// //   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
// //   allowedHeaders: ['Content-Type', 'Authorization', 'token'],
// //   optionsSuccessStatus: 200
// // };

// // app.use(cors(corsOptions));
// // app.options('*', cors(corsOptions));
// // app.use(express.json());

// // app.use("/api/auth", Shoproutes);
// // app.use('/api/products', Productroute);
// // app.use('/api/orders', OrderRouter);

// //   cloudinary.config({
// //     cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
// //     api_key: process.env.CLOUDINARY_API_KEY,
// //     api_secret: process.env.CLOUDINARY_API_SECRET,
// //   });

// // mongoose.connect(process.env.MONGO_URL)
// // .then(async () => {
// //     console.log("✅ Connected to MongoDB");

// //     // Seed Admin User
// //     try {
// //         const adminEmail = process.env.ADMIN_EMAIL || "admin@example.com";
// //         const adminPassword = process.env.ADMIN_PASSWORD || "adminpassword123";

// //         const adminExists = await User.findOne({ email: adminEmail });
// //         if (!adminExists) {
// //             const hashedPassword = await bcrypt.hash(adminPassword, 10);
// //             const newAdmin = new User({
// //                 name: "Admin User",
// //                 email: adminEmail,
// //                 password: hashedPassword,
// //                 role: "admin"
// //             });
// //             await newAdmin.save();
// //             console.log(`🔑 Seeded admin user: ${adminEmail}`);
// //         } else {
// //             console.log(`🔑 Admin user already exists: ${adminExists.email}`);
// //         }
// //     } catch (err) {
// //         console.error("❌ Failed to seed admin user:", err);
// //     }

// //     const PORT = process.env.PORT || 4000;
// //     app.listen(PORT, '0.0.0.0', () => {
// //         console.log(`Server is running on port ${PORT}`);
// //     });
// // })
// // .catch((err) => {
// //     console.log("MongoDB connection error:", err);
// // });



// import { v2 as cloudinary } from "cloudinary";
// import cors from "cors";
// import dotenv from "dotenv";
// import express from "express";
// import mongoose from "mongoose";
// import Shoproutes from "./routes/Authroute.js";
// import OrderRouter from "./routes/Orderroute.js";
// import Productroute from "./routes/Productroute.js";
// import bcrypt from "bcryptjs";
// import User from "./modals/User.js";

// dotenv.config();

// const app = express();

// // 1. Clean allowed origins array (removes dynamic function causing credential reflection errors)
// const allowedOrigins = [
//   'https://e-commerce-z5yl.vercel.app',
//   'http://localhost:5173',
//   process.env.FRONTEND_URL ? process.env.FRONTEND_URL.replace(/\/+$/, '') : null
// ].filter(Boolean);

// // 2. Strict CORS Configuration
// const corsOptions = {
//   origin: allowedOrigins,
//   credentials: true,
//   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
//   allowedHeaders: ['Content-Type', 'Authorization', 'token'],
//   optionsSuccessStatus: 200
// };

// // 3. Mount Middleware
// app.use(cors(corsOptions));
// app.use(express.json());

// // 4. Mount Routes
// app.use("/api/auth", Shoproutes);
// app.use('/api/products', Productroute);
// app.use('/api/orders', OrderRouter);

// // 5. Cloudinary Config
// cloudinary.config({
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET,
// });

// // 6. DB Connection & Server Boot
// mongoose.connect(process.env.MONGO_URL)
//   .then(async () => {
//     console.log("✅ Connected to MongoDB");

//     // Seed Admin User
//     try {
//       const adminEmail = process.env.ADMIN_EMAIL || "admin@example.com";
//       const adminPassword = process.env.ADMIN_PASSWORD || "adminpassword123";

//       const adminExists = await User.findOne({ email: adminEmail });
//       if (!adminExists) {
//         const hashedPassword = await bcrypt.hash(adminPassword, 10);
//         const newAdmin = new User({
//           name: "Admin User",
//           email: adminEmail,
//           password: hashedPassword,
//           role: "admin"
//         });
//         await newAdmin.save();
//         console.log(`🔑 Seeded admin user: ${adminEmail}`);
//       } else {
//         console.log(`🔑 Admin user already exists: ${adminExists.email}`);
//       }
//     } catch (err) {
//       console.error("❌ Failed to seed admin user:", err);
//     }

//     // Dynamic Port Binding for Railway
//     const PORT = process.env.PORT || 4000;
//     app.listen(PORT, '0.0.0.0', () => {
//       console.log(`Server is running on port ${PORT}`);
//     });
//   })
//   .catch((err) => {
//     console.log("MongoDB connection error:", err);
//   });


import { v2 as cloudinary } from "cloudinary";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import Shoproutes from "./routes/Authroute.js";
import OrderRouter from "./routes/Orderroute.js";
import Productroute from "./routes/Productroute.js";
import bcrypt from "bcryptjs";
import User from "./modals/User.js";

dotenv.config();

const app = express();

// 1. Mirror Mode CORS Configuration
// This explicitly tells the server to reflect exactly whatever origin is asking.
const corsOptions = {
  origin: true,
  credentials: true,
};

// 2. Mount Middleware
app.use(cors(corsOptions));
app.use(express.json());

// 3. Mount Routes
app.use("/api/auth", Shoproutes);
app.use('/api/products', Productroute);
app.use('/api/orders', OrderRouter);

// 4. Cloudinary Config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// 5. DB Connection & Server Boot
mongoose.connect(process.env.MONGO_URL)
  .then(async () => {
    console.log("✅ Connected to MongoDB");

    // Seed Admin User
    try {
      const adminEmail = process.env.ADMIN_EMAIL || "admin@example.com";
      const adminPassword = process.env.ADMIN_PASSWORD || "adminpassword123";

      const adminExists = await User.findOne({ email: adminEmail });
      if (!adminExists) {
        const hashedPassword = await bcrypt.hash(adminPassword, 10);
        const newAdmin = new User({
          name: "Admin User",
          email: adminEmail,
          password: hashedPassword,
          role: "admin"
        });
        await newAdmin.save();
        console.log(`🔑 Seeded admin user: ${adminEmail}`);
      } else {
        console.log(`🔑 Admin user already exists: ${adminExists.email}`);
      }
    } catch (err) {
      console.error("❌ Failed to seed admin user:", err);
    }

    // Dynamic Port Binding for Railway
    const PORT = process.env.PORT || 4000;
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("MongoDB connection error:", err);
  });