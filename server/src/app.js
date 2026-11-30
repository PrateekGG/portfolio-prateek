import express from "express";
import cors from "cors";
import contactRouter from "./routes/contact.js";

const app = express();

// Trust first proxy (e.g., Vercel) so req.ip reflects the client IP for rate limiting
app.set("trust proxy", 1);

const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim());

app.use(
  cors({
    origin: (origin, callback) => {
      // allow requests with no origin (curl, server-to-server, health checks)
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
  })
);

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ status: "ok", service: "portfolio-server" });
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/contact", contactRouter);

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ message: "Not found" });
});

export default app;
