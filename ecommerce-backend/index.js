import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import bcrypt from "bcryptjs";
import connectDB from "./config/dbConnection.js";
import { errorHandler } from "./middleware/errorHandler.js";

import authRoutes from "./routes/authenticationRoutes.js";
import userProfileRoutes from "./routes/userProfileRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";

import Product from "./models/product.js";
import User from "./models/user.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/profile", userProfileRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/analytics", analyticsRoutes);

app.get("/", (req, res) => {
  res.json({ status: "E-Commerce MERN API Running" });
});

app.use(errorHandler);

const seedInitialData = async () => {
  const productCount = await Product.countDocuments();
  if (productCount === 0) {
    await Product.insertMany([
      {
        name: "Noise-Cancelling Wireless Headphones",
        description: "Studio-grade ANC over-ear headphones with 40-hour battery life.",
        price: 199.99,
        category: "Electronics",
        brand: "SoundCore",
        stock: 25,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
      },
      {
        name: "Minimalist Chronos Smartwatch",
        description: "AMOLED fitness & notification watch with 10-day battery.",
        price: 149.5,
        category: "Accessories",
        brand: "Chronos",
        stock: 40,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
      },
      {
        name: "Urban Runner Knit Sneakers",
        description: "Breathable everyday athletic sneakers with cushioned sole.",
        price: 89.0,
        category: "Footwear",
        brand: "Stride",
        stock: 30,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
      },
      {
        name: "Classic Denim Overshirt",
        description: "100% organic cotton relaxed-fit overshirt for all seasons.",
        price: 64.0,
        category: "Fashion",
        brand: "NorthThread",
        stock: 20,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600",
      },
      {
        name: "Mechanical Keychron Keyboard",
        description: "Hot-swappable wireless mechanical keyboard with RGB backlight.",
        price: 115.0,
        category: "Electronics",
        brand: "KeyTech",
        stock: 15,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",
      },
      {
        name: "Polarized Aviator Sunglasses",
        description: "UV400 protective lightweight titanium frame sunglasses.",
        price: 55.0,
        category: "Accessories",
        brand: "Solis",
        stock: 50,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600",
      },
    ]);
    console.log("Sample products seeded.");
  }

  const adminExists = await User.findOne({ email: "admin@shop.com" });
  if (!adminExists) {
    const hashedPassword = await bcrypt.hash("admin123", 10);
    await User.create({
      name: "Store Admin",
      email: "admin@shop.com",
      password: hashedPassword,
      role: "admin",
    });
    console.log("Demo admin seeded: admin@shop.com / admin123");
  }
};

const PORT = process.env.PORT || 5000;
connectDB().then(async () => {
  await seedInitialData();
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
});