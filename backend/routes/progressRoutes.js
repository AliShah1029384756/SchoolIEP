const express = require("express");
const ProgressReport = require("../models/ProgressReport");
const Goal = require("../models/Goal");
const { authenticate } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/reports/:iepId", authenticate, async (req, res, next) => {
  try {
    const reports = await ProgressReport.find({ iepId: req.params.iepId }).sort({ createdAt: -1 });
    res.json(reports);
  } catch (error) {
    next(error);
  }
});

router.get("/:iepId", authenticate, async (req, res, next) => {
  try {
    const reports = await ProgressReport.find({ iepId: req.params.iepId }).sort({ createdAt: -1 });
    res.json(reports);
  } catch (error) {
    next(error);
  }
});

router.post("/", authenticate, async (req, res, next) => {
  try {
    const created = await ProgressReport.create(req.body);
    res.status(201).json(created);
  } catch (error) {
    next(error);
  }
});

router.put("/:id", authenticate, async (req, res, next) => {
  try {
    const updated = await ProgressReport.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Progress report not found" });
    res.json(updated);
  } catch (error) {
    next(error);
  }
});

router.put("/goal/:goalId", authenticate, async (req, res, next) => {
  try {
    const updated = await Goal.findByIdAndUpdate(req.params.goalId, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Goal not found" });
    res.json(updated);
  } catch (error) {
    next(error);
  }
});

router.get("/summary/:iepId", authenticate, async (req, res, next) => {
  try {
    const reports = await ProgressReport.find({ iepId: req.params.iepId });
    const total = reports.length;
    const avgProgress = total === 0 ? 0 : Math.round(reports.reduce((a, r) => a + (r.overallProgress || 0), 0) / total);
    res.json({ iepId: req.params.iepId, totalReports: total, averageProgress: avgProgress });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
