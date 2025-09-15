import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";

import OE_Routes from "./routes/OE_Routes.js";
import FE_Routes from "./routes/FE_Routes.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

// Routes
app.use("/oedata", OE_Routes);
app.use("/fedata", FE_Routes);

// DB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.error("DB Connection Error:", err));

app.listen(process.env.PORT, () => {
    console.log(`Server Running on PORT ${process.env.PORT}`);
});
