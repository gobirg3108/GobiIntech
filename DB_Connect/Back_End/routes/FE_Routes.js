import express from "express";
import FE from "../models/FE_Schema.js";

const router = express.Router();

// Create FE
router.post("/", async (req, res) => {
    try {
        const { FE_Id, name, email, field, OE_Id } = req.body;
        const newFE = new FE({ FE_Id, name, email, field, OE_Id });
        await newFE.save();
        res.status(201).json({ message: "FE Created Successfully", newFE });
    } catch (error) {
        if (error.code === 11000) {
            if (error.keyPattern?.email) {
                return res.status(400).json({ message: "Email already exists" });
            }
            if (error.keyPattern?.FE_Id) {
                return res.status(400).json({ message: "FE_Id already exists" });
            }
        }
        res.status(400).json({ message: error.message });
    }
});

// Get All FE
router.get("/", async (req, res) => {
    try {
        const feList = await FE.find();
        res.status(200).json(feList);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get Single FE By FE_Id
router.get("/:FE_Id", async (req, res) => {
    try {
        const singleFE = await FE.findOne({ FE_Id: req.params.FE_Id });
        if (!singleFE) {
            return res.status(404).json({ message: "FE not found" });
        }
        res.status(200).json(singleFE);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update FE
router.put("/:FE_Id", async (req, res) => {
    try {
        const updateFE = await FE.findOneAndUpdate(
            { FE_Id: req.params.FE_Id },
            req.body,
            { new: true, runValidators: true }
        );
        if (!updateFE) {
            return res.status(404).json({ message: "FE not found" });
        }
        res.status(200).json({ message: "FE Updated Successfully", updateFE });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete FE
router.delete("/:FE_Id", async (req, res) => {
    try {
        const deleteFE = await FE.findOneAndDelete({ FE_Id: req.params.FE_Id });
        if (!deleteFE) {
            return res.status(404).json({ message: "FE not found" });
        }
        res.status(200).json({ message: "FE Deleted Successfully", deleteFE });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
