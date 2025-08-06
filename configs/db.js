import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
      throw new Error("MONGODB_URI is undefined. Check your .env file.");
    }

    await mongoose.connect(mongoURI); // ✅ Clean Mongoose 7+ connection

    // ✅ Success log after connection
    mongoose.connection.on("connected", () => {
      console.log("✅ Database connected successfully");
    });

    // ❌ Log connection errors
    mongoose.connection.on("error", (err) => {
      console.error("❌ DB Connection Error:", err.message);
    });

  } catch (error) {
    console.log("❌ Error while connecting to DB:", error.message);
    process.exit(1);
  }
};

export default connectDB;
