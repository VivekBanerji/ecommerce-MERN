
import "dotenv/config";
import dns from "node:dns";
import express from "express";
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

// Fix local Node.js DNS resolution.
// Vercel uses its own runtime DNS configuration.
if (!process.env.VERCEL) {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
}

const app = express();

// CORS configuration
const allowedOrigins = [
  process.env.FRONTEND_URL,
  "http://localhost:5173",
  "http://localhost:3000",
].filter(Boolean);

const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests without an Origin header (Postman, server-to-server).
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error(`CORS blocked origin: ${origin}`));
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/profile", userProfileRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/analytics", analyticsRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({
    success: true,
    status: "E-Commerce MERN API Running",
  });
});

// Error handler
app.use(errorHandler);

// Seed initial database data
const seedInitialData = async () => {
  const productCount = await Product.countDocuments();

  if (productCount === 0) {
    await Product.insertMany([
      {
        name: "Noise-Cancelling Wireless Headphones",
        description:
          "Studio-grade ANC over-ear headphones with 40-hour battery life.",
        price: 199.99,
        category: "Electronics",
        brand: "SoundCore",
        stock: 25,
        rating: 4.8,
        image:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
      },
      {
        name: "Minimalist Chronos Smartwatch",
        description:
          "AMOLED fitness & notification watch with 10-day battery.",
        price: 149.5,
        category: "Accessories",
        brand: "Chronos",
        stock: 40,
        rating: 4.6,
        image:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
      },
      {
        name: "Urban Runner Knit Sneakers",
        description:
          "Breathable everyday athletic sneakers with cushioned sole.",
        price: 89,
        category: "Footwear",
        brand: "Stride",
        stock: 30,
        rating: 4.5,
        image:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
      },
      {
        name: "Classic Denim Overshirt",
        description:
          "100% organic cotton relaxed-fit overshirt for all seasons.",
        price: 64,
        category: "Fashion",
        brand: "NorthThread",
        stock: 20,
        rating: 4.7,
        image:
          "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600",
      },
      {
        name: "Mechanical Keychron Keyboard",
        description:
          "Hot-swappable wireless mechanical keyboard with RGB backlight.",
        price: 115,
        category: "Electronics",
        brand: "KeyTech",
        stock: 15,
        rating: 4.9,
        image:
          "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",
      },
      {
        name: "Polarized Aviator Sunglasses",
        description:
          "UV400 protective lightweight titanium frame sunglasses.",
        price: 55,
        category: "Accessories",
        brand: "Solis",
        stock: 50,
        rating: 4.4,
        image:
          "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600",
      },
    ]);

    console.log("Sample products seeded.");
  }

  const adminExists = await User.findOne({
    email: "admin@shop.com",
  });

  if (!adminExists) {
    const hashedPassword = await bcrypt.hash("admin123", 10);

    await User.create({
      name: "Store Admin",
      email: "admin@shop.com",
      password: hashedPassword,
      role: "admin",
    });

    console.log("Demo admin seeded: admin@shop.com");
  }
};

// Initialize database and start local server
const startServer = async () => {
  try {
    await connectDB();

    await seedInitialData();

    if (!process.env.VERCEL) {
      const PORT = process.env.PORT || 5000;

      app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
      });
    }
  } catch (error) {
    console.error("Server initialization failed:", error);
    process.exit(1);
  }
};

await startServer();

// Export Express app for Vercel
export default app;
