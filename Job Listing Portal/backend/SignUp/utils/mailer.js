const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendOtpMail = async (toEmail, otp) => {
  await transporter.sendMail({
    from: `"TalentWay" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: "Your Login OTP",
    html: `
      <h2>OTP Verification</h2>
      <p>Your OTP is:</p>
      <h1>${otp}</h1>
      <p>This OTP is valid for 5 minutes.</p>
    `
  });
};

module.exports = { sendOtpMail };
