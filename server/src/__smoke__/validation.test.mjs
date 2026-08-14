// Quick smoke test for contact form validation — no database required.
// Run with: node src/__smoke__/validation.test.mjs
import express from "express";
import request from "supertest";
import { contactValidationRules, handleValidationErrors } from "../middleware/validateContact.js";

const app = express();
app.use(express.json());
app.post("/api/contact", contactValidationRules, handleValidationErrors, (_req, res) => {
  res.status(201).json({ message: "ok" });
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
  console.log("Contact form validation smoke test");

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

  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed > 0 ? 1 : 0);
}

run();
