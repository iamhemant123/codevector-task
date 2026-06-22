import dotenv from "dotenv";
import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

import Product from "../models/Product.js";

dotenv.config();

// Connect to database before running seed operation
await mongoose.connect(process.env.MONGO_URI);

const categories = [
  "Electronics",
  "Fashion",
  "Books",
  "Sports",
  "Home",
];

const generateProducts = async () => {
  try {
    console.log("Generating 200000 products...");

    const products = [];

    // Generate sample product data for testing pagination and filtering
    for (let i = 1; i <= 200000; i++) {
      products.push({
        name: `Product ${i}`,
        category:
          categories[Math.floor(Math.random() * categories.length)],
        price: Math.floor(Math.random() * 10000) + 100,
        unique_id: uuidv4(),

        // Distribute products across the last 12 months
        createdAt: new Date(
          Date.now() - Math.floor(Math.random() * 31536000000)
        ),
        updatedAt: new Date(),
      });
    }

    // Clear existing products before inserting fresh seed data
    await Product.deleteMany();

    // Bulk insert for better performance
    await Product.insertMany(products);

    console.log("200000 products inserted successfully");

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

generateProducts();