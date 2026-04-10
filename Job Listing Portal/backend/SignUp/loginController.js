const User = require("./module");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { sendOtpMail } = require("./utils/mailer.js");


// SEND OTP
const sendLoginOtp = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ ok: false, message: "Email & password required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ ok: false, message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ ok: false, message: "Invalid credentials" });
    }

    // generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    user.loginOtp = otp;
    user.otpExpires = Date.now() + 5 * 60 * 1000; // 5 minutes
    await user.save();

    // ✅ SEND OTP EMAIL
    await sendOtpMail(email, otp);

    res.status(200).json({
      ok: true,
      message: "OTP sent to your email"
    });

  } catch (err) {
    console.error("Send OTP error:", err);
    res.status(500).json({ ok: false, message: "Failed to send OTP" });
  }
};


// VERIFY OTP
const verifyLoginOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });

    if (
      !user ||
      user.loginOtp !== otp ||
      user.otpExpires < Date.now()
    ) {
      return res.status(400).json({ ok: false, message: "Invalid or expired OTP" });
    }

    user.loginOtp = null;
    user.otpExpires = null;
    await user.save();

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      ok: true,
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role
      }
    });

  } catch (err) {
    res.status(500).json({ ok: false, message: "Server error" });
  }
};

module.exports = { sendLoginOtp, verifyLoginOtp };
