import mongoose from "mongoose";

// Establish connection with MongoDB database
const connectDB = async () => {
  try {
    // Connect using MongoDB connection string from environment variables
    const conn = await mongoose.connect(process.env.MONGO_URI);

    // Log successful database connection along with host name
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("Database Connection Failed:", error.message);

    // Stop server startup if database connection fails
    process.exit(1);
  }
};

export default connectDB;