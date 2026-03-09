const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail', // or use SMTP of Zoho, SendGrid, etc.
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS   // App password if Gmail
  }
});

const sendOtpEmail = async (email, otp, name = '') => {
  const mailOptions = {
    from: `"Your E-commerce" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Your Verification OTP',
    html: `
      <h2>Hello${name ? ' ' + name : ''},</h2>
      <p>Use this OTP to verify your account:</p>
      <h1 style="letter-spacing: 8px; color: #4f46e5;">${otp}</h1>
      <p>This OTP is valid for <strong>10 minutes</strong>.</p>
      <p>If you didn't request this, please ignore this email.</p>
    `
  };

  await transporter.sendMail(mailOptions);
};

module.exports = { sendOtpEmail };