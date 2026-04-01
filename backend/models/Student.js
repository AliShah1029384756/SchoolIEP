const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    studentId: { type: String, required: true, unique: true },
    grade: { type: String, default: "" },
    schoolId: { type: String, required: true },
    disabilities: [{ type: String }],
    specialNeeds: { type: String, default: "" },
  },
  { timestamps: true }
);

studentSchema.index({ schoolId: 1, lastName: 1, firstName: 1 });

module.exports = mongoose.model("Student", studentSchema);
