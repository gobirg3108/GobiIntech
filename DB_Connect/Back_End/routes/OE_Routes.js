import express from "express";
import OE from "../models/OE_Schema.js";
import FE from "../models/FE_Schema.js";

const router = express.Router();

// Create OE
router.post("/", async (req, res) => {
    try {
        const { OE_Id, name, email } = req.body;
        const newOE = new OE({ OE_Id, name, email });
        await newOE.save();
        res.status(201).json({ message: "OE Created Successfully", newOE });
    } catch (error) {
        if (error.code === 11000) {
            if (error.keyPattern?.email) {
                return res.status(400).json({ message: "Email already exists" });
            }
            if (error.keyPattern?.OE_Id) {
                return res.status(400).json({ message: "OE_Id already exists" });
            }
        }
        res.status(400).json({ message: error.message });
    }
});

// Get All OE
router.get("/", async (req, res) => {
    try {
        const oeList = await OE.find();
        res.status(200).json(oeList);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get Single OE By OE_Id
router.get("/:OE_Id", async (req, res) => {
    try {
        const singleOE = await OE.findOne({ OE_Id: req.params.OE_Id });
        if (!singleOE) {
            return res.status(404).json({ message: "OE not found" });
        }
        res.status(200).json(singleOE);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update OE
router.put("/:OE_Id", async (req, res) => {
    try {
        const updateOE = await OE.findOneAndUpdate(
            { OE_Id: req.params.OE_Id },
            req.body,
            { new: true, runValidators: true }
        );
        if (!updateOE) {
            return res.status(404).json({ message: "OE not found" });
        }
        res.status(200).json({ message: "OE Updated Successfully", updateOE });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete OE
router.delete("/:OE_Id", async (req, res) => {
    try {
        const deleteOE = await OE.findOneAndDelete({ OE_Id: req.params.OE_Id });
        if (!deleteOE) {
            return res.status(404).json({ message: "OE not found" });
        }
        res.status(200).json({ message: "OE Deleted Successfully", deleteOE });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get all OEs with their FEs

router.get("/with-fe/all", async (req, res) => {
    try {
        const oes = await OE.find();

        const result = await Promise.all(
            oes.map(async (oe) => {
                const feList = await FE.find({ OE_Id: oe.OE_Id });
                return {
                    OE_Id: oe.OE_Id,
                    name: oe.name,
                    email: oe.email,
                    FEs: feList.map(fe => ({
                        FE_Id: fe.FE_Id,
                        name: fe.name,
                        email: fe.email,
                        field: fe.field
                    }))
                };
            })
        );

        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get one OE with its FE

router.get("/:OE_Id/with-fe", async (req, res) => {
    try {
        const oe = await OE.findOne({ OE_Id: req.params.OE_Id });
        if (!oe) {
            return res.status(404).json({ message: "OE not found" });
        }

        const feList = await FE.find({ OE_Id: oe.OE_Id });

        res.status(200).json({
            OE_Id: oe.OE_Id,
            name: oe.name,
            email: oe.email,
            FEs: feList.map(fe => ({
                FE_Id: fe.FE_Id,
                name: fe.name,
                email: fe.email,
                field: fe.field
            }))
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
