// backend/config/mongoose.config.js

import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // const conn = await mongoose.connect('mongodb://localhost:27017/QuickCart');
    const conn = await mongoose.connect('mongodb+srv://balajidevtar:Admin123@cluster0.0zorqus.mongodb.net/QuickCart?appName=QuickCart');
    console.log(`📦 MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Error connecting to MongoDB: ${error.message}`);
    process.exit(1); // Exit process if DB fails
  }
};

export default connectDB;































































