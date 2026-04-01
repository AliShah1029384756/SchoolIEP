const mongoose = require("mongoose");

const progressReportSchema = new mongoose.Schema(
  {
    iepId: { type: mongoose.Schema.Types.ObjectId, ref: "IEP", required: true },
    period: { type: String, enum: ["quarter", "semester", "year"], default: "quarter" },
    summary: { type: String, default: "" },
    overallProgress: { type: Number, min: 0, max: 100, default: 0 },
    observations: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("ProgressReport", progressReportSchema);
