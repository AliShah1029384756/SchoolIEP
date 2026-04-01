const mongoose = require("mongoose");

const goalSchema = new mongoose.Schema(
  {
    iepId: { type: mongoose.Schema.Types.ObjectId, ref: "IEP", required: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ["academic", "behavioral", "social", "physical", "communication"],
      default: "academic",
    },
    status: {
      type: String,
      enum: ["not-started", "on-track", "at-risk", "completed"],
      default: "not-started",
    },
    targetDate: Date,
    progressPercentage: { type: Number, min: 0, max: 100, default: 0 },
    observations: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Goal", goalSchema);
