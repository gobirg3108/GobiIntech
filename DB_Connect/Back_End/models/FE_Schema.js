import mongoose from "mongoose";

const FE_Schema = new mongoose.Schema({
    FE_Id: { type: Number, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    field: { type: String },
    OE_Id: { type: Number, required: true } // Connect FE
});

export default mongoose.model("FE", FE_Schema);
