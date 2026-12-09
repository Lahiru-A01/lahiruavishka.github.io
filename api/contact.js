// Vercel serverless function: POST /api/contact
import nodemailer from "nodemailer";

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { name = "", email = "", message = "" } = req.body || {};
  if (!name.trim() || !isEmail(email) || !message.trim() || message.length > 2000) {
    return res.status(400).json({ error: "Invalid input" });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.CONTACT_TO,
      replyTo: email,
      subject: `Portfolio message from ${name.slice(0, 100)}`,
      text: `${message}\n\nFrom: ${name} <${email}>`,
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Mail error:", err.message);
    return res.status(500).json({ error: "Could not send message" });
  }
}
