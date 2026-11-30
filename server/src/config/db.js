import mongoose from "mongoose";

let connectionPromise = null;

/**
 * Connect to MongoDB, reusing an active connection or in-flight promise
 * across serverless invocations.
 */
export async function connectDB() {
  if (mongoose.connection.readyState === 1) return;

  if (connectionPromise) {
    return connectionPromise;
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error(
      "MONGODB_URI is not set. Add a MongoDB connection string to server/.env (see .env.example) — a free MongoDB Atlas cluster works well."
    );
  }

  connectionPromise = mongoose
    .connect(uri)
    .then(() => {
      console.log("MongoDB connected");
    })
    .catch((err) => {
      connectionPromise = null;
      throw err;
    });

  return connectionPromise;
}
