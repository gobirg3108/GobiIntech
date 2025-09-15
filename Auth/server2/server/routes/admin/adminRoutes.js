import express from "express";
import speakeasy from "speakeasy";
import qrcode from "qrcode";
import Admin from "../../models/admin/adminSchema.js";

const router = express.Router();

// Register Admin
router.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return res.json({ message: "Admin already exists" });
    }

    // Generate TOTP secret
    const secret = speakeasy.generateSecret({ length: 20 });

    const admin = new Admin({ email, password });
    admin.setAuthCode(secret.base32);
    await admin.save();

    // QR Code (for authenticator apps)
    const qrData = await qrcode.toDataURL(secret.otpauth_url);

    res.status(201).json({
      message: "Admin created successfully",
      secret: secret.base32,   // ⚠️ For testing only, remove in production
      qrCode: qrData
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Login Admin
router.post("/login", async (req, res) => {
  try {
    const { email, password, otp } = req.body;
    const admin = await Admin.findOne({ email }).select("+password +authCode");

    if (!admin || !(await admin.comparePassword(password))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    if (!otp) {
      return res.status(400).json({ message: "OTP required" });
    }

    const otpSecret = admin.getAuthCode();

    const verified = speakeasy.totp.verify({
      secret: otpSecret,
      encoding: "base32",
      token: otp,
      window: 1,
    });

    if (!verified) {
      return res.status(401).json({ message: "Invalid OTP" });
    }

    res.json({ message: "Login successful" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
