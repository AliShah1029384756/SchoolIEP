const express = require("express");
const Goal = require("../models/Goal");
const { authenticate } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", authenticate, async (req, res, next) => {
  try {
    const query = {};
    if (req.query.iepId) query.iepId = req.query.iepId;
    const items = await Goal.find(query).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", authenticate, async (req, res, next) => {
  try {
    const item = await Goal.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Goal not found" });
    res.json(item);
  } catch (error) {
    next(error);
  }
});

router.put("/:id", authenticate, async (req, res, next) => {
  try {
    const updated = await Goal.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Goal not found" });
    res.json(updated);
  } catch (error) {
    next(error);
  }
});

router.post("/", authenticate, async (req, res, next) => {
  try {
    const created = await Goal.create(req.body);
    res.status(201).json(created);
  } catch (error) {
    next(error);
  }
});

router.patch("/:id/progress", authenticate, async (req, res, next) => {
  try {
    const updated = await Goal.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Goal not found" });
    res.json(updated);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", authenticate, async (req, res, next) => {
  try {
    const deleted = await Goal.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Goal not found" });
    res.json({ message: "Goal deleted" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
