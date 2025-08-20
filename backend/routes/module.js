import express from "express";
import Module from "../models/Module.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, async (req, res) => {
    try {
        const module = new Module({ ...req.body, user: req.user.id });
        await module.save();
        res.status(201).json(module);
    } catch (err) {
        res.status(500).json({ message: "Server Error", error: err.message });
    }
});


router.get("/", authMiddleware, async (req, res) => {
    try {
        const modules = await Module.find({ user: req.user.id });
        res.json(modules);
    } catch (err) {
        res.status(500).json({ message: "Server Error", error: err.message });
    }
});

export default router;