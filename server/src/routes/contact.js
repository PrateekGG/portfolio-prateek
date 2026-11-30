import { Router } from "express";
import Message from "../models/Message.js";
import { contactValidationRules, handleValidationErrors } from "../middleware/validateContact.js";
import { requireAdmin } from "../middleware/requireAdmin.js";
import { createRateLimiter } from "../middleware/rateLimit.js";

const router = Router();
const contactLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 5 });

// POST /api/contact
router.post("/", contactLimiter, contactValidationRules, handleValidationErrors, async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    const saved = await Message.create({ name, email, subject, message });

    return res.status(201).json({
      message: "Message received. Thanks for reaching out!",
      id: saved._id,
    });
  } catch (err) {
    console.error("Contact form error:", err);
    return res.status(500).json({ message: "Server error. Please try again later." });
  }
});

// GET /api/contact — list saved messages (protected by ADMIN_SECRET in production)
router.get("/", requireAdmin, async (_req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 }).limit(50);
    return res.json(messages);
  } catch (err) {
    console.error("Fetch messages error:", err);
    return res.status(500).json({ message: "Server error. Please try again later." });
  }
});

export default router;
