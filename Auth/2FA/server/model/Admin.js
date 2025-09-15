import mongoose from "mongoose";

const AdminSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    secretKey: { type: String, required: true },
});

export default mongoose.model("Admin", AdminSchema);
