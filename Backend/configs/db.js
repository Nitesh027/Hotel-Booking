import mongoose from "mongoose";

const connectDB = async () => {
  try {
    mongoose.connection.on("connected", () => console.log("✅ Database Connected"));
    mongoose.connection.on("error", (err) => console.log("❌ MongoDB Error:", err));
    mongoose.connection.on("disconnected", () => console.log("⚠️ MongoDB Disconnected"));

    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: "hotel-booking",
    });
  } catch (error) {
    console.log("❌ DB Connection Error:", error.message);
  }
};

export default connectDB;


