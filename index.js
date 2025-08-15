import express from "express";
import nodemailer from "nodemailer";

const app = express();

// Required to parse JSON request body
app.use(express.json());

// Your API route for handling the form submission
app.post("/api/form/new", (req, res) => {
  // 🔐 Your Gmail & App Password
  const adminEmail = "decentthato@gmail.com"; // Replace with your Gmail
  const adminPASS = "dgle alab glii exij";     // Replace with your 16-digit App Password

  const { reciever_email, name, email, subject, message } = req.body;

  // Configure nodemailer with Gmail SMTP
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: adminEmail,
      pass: adminPASS,
    },
  });

  // Mail details
  const mailOptions = {
    from: `"Website Contact Form" <${adminEmail}>`,
    to: reciever_email,
    subject: `New Contact Form Submission from ${name}`,
    replyTo: email,
    html: `
      <h2>You’ve received a new message from your website contact form</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Em
