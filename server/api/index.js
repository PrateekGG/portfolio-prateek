// Vercel serverless entry point.
// Wraps the same Express app used for local dev, reusing one cached
// MongoDB connection across warm invocations.
import "dotenv/config";
import app from "../src/app.js";
import { connectDB } from "../src/config/db.js";

export default async function handler(req, res) {
  await connectDB();
  return app(req, res);
}
