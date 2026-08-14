import mongoose from "mongoose";

let isConnected = false;

export async function connectDB() {
  if (isConnected) return;

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error(
      "MONGODB_URI is not set. Add a MongoDB connection string to server/.env (see .env.example) — a free MongoDB Atlas cluster works well."
    );
  }

  await mongoose.connect(uri);
  isConnected = true;
  console.log("MongoDB connected");
}
