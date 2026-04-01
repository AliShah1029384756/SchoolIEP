const mongoose = require("mongoose");

const iepSchema = new mongoose.Schema(
  {
    studentName: { type: String, required: true },
    grade: { type: String, default: "" },
    schoolId: { type: String, required: true },
    status: {
      type: String,
      enum: ["draft", "active", "inactive", "expired"],
      default: "draft",
    },
    startDate: Date,
    endDate: Date,
    nextMeeting: Date,
    notes: { type: String, default: "" },
  },
  { timestamps: true }
);

iepSchema.index({ schoolId: 1, studentName: 1 });

module.exports = mongoose.model("IEP", iepSchema);
