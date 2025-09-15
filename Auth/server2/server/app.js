import dotenv from "dotenv";
dotenv.config();
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import adminRoutes from "./routes/admin/adminRoutes.js";

const { DB_CONNECTION, DATABASE, PORT } = process.env;
const app = express();
const router = express.Router();

app.use(express.json());
app.use(cors());

// Routes
app.use("/admin", adminRoutes);
app.use("/", router);

// Root endpoint
router.get("/", (req, res) => {
    res.send("Connected...! 😎😉");
});

// MongoDB Connection
mongoose
    .connect(DB_CONNECTION + DATABASE)
    .then(() => console.log("Mongo DB Connected ✔"))
    .catch((err) => console.error("Mongo DB Connection Failed ", err));

// Server
app.listen(PORT, () => {
    console.log(`Server Running on ${PORT} `);
});
