import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { encrypt, decrypt } from "../../utils/crypto.js";

const adminSchema = new mongoose.Schema({
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true, select: false },
    authCode: {
        iv: { type: String, required: true },
        content: { type: String, required: true }
    }
}, { timestamps: true });

// Hash password before save
adminSchema.pre("save", async function (next) {
    if (this.isModified("password")) {
        this.password = await bcrypt.hash(this.password, 10);
    }
    next();
});

// Compare password
adminSchema.methods.comparePassword = async function (enteredPassword) {
    return bcrypt.compare(enteredPassword, this.password);
};

// Encrypt secret before saving
adminSchema.methods.setAuthCode = function (plainSecret) {
    this.authCode = encrypt(plainSecret);
};

// Decrypt secret
adminSchema.methods.getAuthCode = function () {
    return decrypt(this.authCode);
};

export default mongoose.model("admin_details", adminSchema);
