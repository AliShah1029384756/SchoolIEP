const express = require("express");
const Parent = require("../models/Parent");
const { authenticate } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", authenticate, async (req, res, next) => {
  try {
    const items = await Parent.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    next(error);
  }
});

router.post("/", authenticate, async (req, res, next) => {
  try {
    const created = await Parent.create(req.body);
    res.status(201).json(created);
  } catch (error) {
    next(error);
  }
});

router.get("/student/:studentId", authenticate, async (req, res, next) => {
  try {
    const items = await Parent.find({ studentId: req.params.studentId }).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", authenticate, async (req, res, next) => {
  try {
    const item = await Parent.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Parent not found" });
    res.json(item);
  } catch (error) {
    next(error);
  }
});

router.put("/:id", authenticate, async (req, res, next) => {
  try {
    const updated = await Parent.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Parent not found" });
    res.json(updated);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", authenticate, async (req, res, next) => {
  try {
    const deleted = await Parent.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Parent not found" });
    res.json({ message: "Parent deleted" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
