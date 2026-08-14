import { Router } from "express";
import Message from "../models/Message.js";
import { contactValidationRules, handleValidationErrors } from "../middleware/validateContact.js";

const router = Router();

// POST /api/contact
router.post("/", contactValidationRules, handleValidationErrors, async (req, res) => {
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

// GET /api/contact — list saved messages (useful for local dev / admin check)
router.get("/", async (_req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 }).limit(50);
    return res.json(messages);
  } catch (err) {
    console.error("Fetch messages error:", err);
    return res.status(500).json({ message: "Server error. Please try again later." });
  }
});

export default router;
