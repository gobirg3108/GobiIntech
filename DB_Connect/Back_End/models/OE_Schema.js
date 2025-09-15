import mongoose from "mongoose";

const OE_Schema = new mongoose.Schema({
    OE_Id: { type: Number, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true }
});

export default mongoose.model("OE", OE_Schema);
