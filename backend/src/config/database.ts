import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const DIRECT_URI =
  "mongodb://Shashank:Sharika%40%23520@ac-psuobop-shard-00-00.ji4paz6.mongodb.net:27017,ac-psuobop-shard-00-01.ji4paz6.mongodb.net:27017,ac-psuobop-shard-00-02.ji4paz6.mongodb.net:27017/FITFORGE?ssl=true&replicaSet=atlas-r8ifpy-shard-0&authSource=admin&retryWrites=true&w=majority";

const connectDB = async () => {
  const primaryUri = process.env.MONGODB_URI || DIRECT_URI;
  try {
    await mongoose.connect(primaryUri, {
      serverSelectionTimeoutMS: 5000,
      family: 4,
    });
    console.log("MongoDB connected Successfully");
  } catch (error) {
    console.error("MongoDB primary connection failed, trying direct replica set fallback...", error);
    try {
      await mongoose.connect(DIRECT_URI, {
        serverSelectionTimeoutMS: 5000,
        family: 4,
      });
      console.log("MongoDB direct replica set connected Successfully");
    } catch (fallbackError) {
      console.error("MongoDB fatal connection error:", fallbackError);
    }
  }
};

export default connectDB;
