import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    unique_id: {
      type: String,
      required: true,
      unique: true, // Prevent duplicate product identifiers
    },
  },
  {
    // Automatically adds createdAt and updatedAt fields
    timestamps: true,
  }
);

// Optimized for cursor-based pagination and latest product queries
productSchema.index({
  createdAt: -1,
  _id: -1,
});

// Optimized for category filtering with pagination
productSchema.index({
  category: 1,
  createdAt: -1,
  _id: -1,
});

export default mongoose.model("Product", productSchema);