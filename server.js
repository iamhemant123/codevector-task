import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";

dotenv.config();

// Establish MongoDB connection before handling requests
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Root endpoint to verify backend is running
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "CodeVector Backend Running",
  });
});

// Health check endpoint for monitoring and deployment platforms
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
  });
});

// Product related API routes
app.use("/api/products", productRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});