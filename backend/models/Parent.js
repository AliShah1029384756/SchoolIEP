const mongoose = require("mongoose");

const parentSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, lowercase: true },
    phone: { type: String, default: "" },
    relationship: { type: String, enum: ["mother", "father", "guardian", "other"], default: "guardian" },
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    schoolId: { type: String, required: true },
    consentGiven: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Parent", parentSchema);
