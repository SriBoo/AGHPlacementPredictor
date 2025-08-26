import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    aptitude: { type: Number, required: true, min: 0, max: 100 },
    coding: { type: Number, required: true, min: 0, max: 100 },
    resume: { type: Number, required: true, min: 0, max: 100 },
    mockInterview: { type: Number, required: true, min: 0, max: 100 },
    readinessScore: { type: Number, default: 0 },
    improvementPlan: { type: [String], default: [] }
  },
  { timestamps: true }
);

export default mongoose.model("Student", studentSchema);
