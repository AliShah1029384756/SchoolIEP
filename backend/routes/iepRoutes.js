const express = require("express");
const IEP = require("../models/IEP");
const { authenticate } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", authenticate, async (req, res, next) => {
  try {
    const query = {};
    if (req.query.schoolId) query.schoolId = req.query.schoolId;
    if (req.query.status) query.status = req.query.status;
    const items = await IEP.find(query).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    next(error);
  }
});

router.get("/school/:schoolId", authenticate, async (req, res, next) => {
  try {
    const items = await IEP.find({ schoolId: req.params.schoolId }).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    next(error);
  }
});

router.get("/student/:studentName", authenticate, async (req, res, next) => {
  try {
    const items = await IEP.find({ studentName: req.params.studentName }).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    next(error);
  }
});

router.post("/", authenticate, async (req, res, next) => {
  try {
    const created = await IEP.create(req.body);
    res.status(201).json(created);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", authenticate, async (req, res, next) => {
  try {
    const item = await IEP.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "IEP not found" });
    res.json(item);
  } catch (error) {
    next(error);
  }
});

router.put("/:id", authenticate, async (req, res, next) => {
  try {
    const updated = await IEP.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "IEP not found" });
    res.json(updated);
  } catch (error) {
    next(error);
  }
});

router.patch("/:id/status", authenticate, async (req, res, next) => {
  try {
    const updated = await IEP.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!updated) return res.status(404).json({ message: "IEP not found" });
    res.json(updated);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", authenticate, async (req, res, next) => {
  try {
    const deleted = await IEP.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "IEP not found" });
    res.json({ message: "IEP deleted" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
