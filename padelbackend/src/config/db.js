import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try {
    console.log("🔵 Connecting to MongoDB...", process.env.DATABASE_URL);
    await mongoose.connect(process.env.DATABASE_URL, {
      dbName: process.env.DB_NAME,
    });

    console.log("✅ MongoDB connected successfully!");
  } catch (error) {
    console.error("❌ DB connection failed:", error.message);
    process.exit(1);
  }
};

process.on("SIGINT", async () => {
  await mongoose.connection.close();
  console.log("🔴 MongoDB connection closed.");
  process.exit(0);
});

export default connectDB;
