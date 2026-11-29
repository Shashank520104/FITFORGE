import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try {
    const uri =
      process.env.MONGODB_URI ||
      "mongodb+srv://Shashank:Sharika%40%23520@cluster0.ji4paz6.mongodb.net/FITFORGE?appName=Cluster0";
    await mongoose.connect(uri);
    console.log("MongoDB connected Successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
  }
};

export default connectDB;