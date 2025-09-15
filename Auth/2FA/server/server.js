import dotenv from "dotenv";
dotenv.config();
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import qrcode from "qrcode";
import speakeasy from "speakeasy";
import Admin from "./model/Admin.js";

const { DB_CONNECTION, DATABASE, PORT } = process.env;
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose
    .connect(DB_CONNECTION + DATABASE)
    .then(() => console.log("Mongo DB Connected ✔"))
    .catch((err) => console.error("Mongo DB Connection Failed ", err));

// Generate Secret & QR Code
app.post("/generate", async (req, res) => {
    try {
        const { email } = req.body;
        const admin = await Admin.findOne({ email });
        if (admin) {
            return res.json({ message: "Email already in use" });
        }

        const secret = speakeasy.generateSecret({
            name: `My Website (${email})`,
        });

        await Admin.create({
            email,
            secretKey: secret.base32,
        });

        qrcode.toDataURL(secret.otpauth_url, (error, data_url) => {
            if (error) {
                return res.json({ message: "Something went wrong" });
            }
            res.json({ qr: data_url }); // 👈 send as object
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Verify OTP
app.post("/verify", async (req, res) => {
    const { email, token } = req.body;
    const admin = await Admin.findOne({ email });

    if (!admin) {
        return res.json({ message: "Admin not found" });
    }

    const verified = speakeasy.totp.verify({
        secret: admin.secretKey,
        encoding: "base32",
        token,
        window: 1,
    });

    res.status(200).json({ verified }); // 👈 send as object
});

// Server Connection
app.listen(PORT, () => {
    console.log(`Server Running on ${PORT}`);
});
