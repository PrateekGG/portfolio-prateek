// Quick smoke test for contact form validation, rate limiting, and admin auth — no database required.
// Run with: node src/__smoke__/validation.test.mjs
import express from "express";
import request from "supertest";
import { contactValidationRules, handleValidationErrors } from "../middleware/validateContact.js";
import { createRateLimiter } from "../middleware/rateLimit.js";
import { requireAdmin } from "../middleware/requireAdmin.js";

const app = express();
app.use(express.json());
app.post(
  "/api/contact",
  createRateLimiter({ windowMs: 60_000, max: 5 }),
  contactValidationRules,
  handleValidationErrors,
  (_req, res) => {
    res.status(201).json({ message: "ok" });
  }
);
app.get("/api/contact", requireAdmin, (_req, res) => {
  res.json([]);
});

let passed = 0;
let failed = 0;

function check(name, condition) {
  if (condition) {
    passed++;
    console.log(`  PASS  ${name}`);
  } else {
    failed++;
    console.log(`  FAIL  ${name}`);
  }
}

async function run() {
  console.log("Contact form validation & middleware smoke test");

  const valid = {
    name: "Jane Doe",
    email: "jane@example.com",
    subject: "Internship opportunity",
    message: "Hi, I'd love to connect about a role.",
  };
  const res1 = await request(app).post("/api/contact").send(valid);
  check("accepts a fully valid payload", res1.status === 201);

  const res2 = await request(app).post("/api/contact").send({ ...valid, email: "not-an-email" });
  check("rejects an invalid email", res2.status === 400);

  const res3 = await request(app).post("/api/contact").send({ ...valid, name: "" });
  check("rejects an empty name", res3.status === 400);

  const res4 = await request(app).post("/api/contact").send({ ...valid, message: "short" });
  check("rejects a too-short message", res4.status === 400);

  const res5 = await request(app).post("/api/contact").send({});
  check("rejects an empty payload", res5.status === 400);

  // 6th request from same IP should hit the rate limit (max 5)
  const res6 = await request(app).post("/api/contact").send(valid);
  check("rate limits after max requests", res6.status === 429);

  // Admin auth check when ADMIN_SECRET is set
  process.env.ADMIN_SECRET = "test-secret";
  const res7 = await request(app).get("/api/contact");
  check("rejects unauthenticated GET /api/contact when ADMIN_SECRET is set", res7.status === 401);

  const res8 = await request(app)
    .get("/api/contact")
    .set("x-admin-secret", "test-secret");
  check("allows GET /api/contact with valid x-admin-secret", res8.status === 200);

  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed > 0 ? 1 : 0);
}

run();
