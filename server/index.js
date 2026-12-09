import "dotenv/config";
import express from "express";
import nodemailer from "nodemailer";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const PORT = process.env.PORT || 5000;
const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "dist");

app.use(express.json({ limit: "10kb" }));

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

app.post("/api/contact", async (req, res) => {
  const { name = "", email = "", message = "" } = req.body || {};
  if (!name.trim() || !isEmail(email) || !message.trim() || message.length > 2000) {
    return res.status(400).json({ error: "Invalid input" });
  }
  try {
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.CONTACT_TO,
      replyTo: email,
      subject: `Portfolio message from ${name.slice(0, 100)}`,
      text: `${message}\n\nFrom: ${name} <${email}>`,
    });
    res.json({ ok: true });
  } catch (err) {
    console.error("Mail error:", err.message);
    res.status(500).json({ error: "Could not send message" });
  }
});

// Serve the built site when running in production
app.use(express.static(dist));
app.get("*", (_req, res) => res.sendFile(path.join(dist, "index.html")));

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
