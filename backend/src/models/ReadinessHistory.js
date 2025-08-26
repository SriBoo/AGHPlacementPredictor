import mongoose from "mongoose";

const historySchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Types.ObjectId, ref: "Student", required: true },
    snapshot: {
      aptitude: Number,
      coding: Number,
      resume: Number,
      mockInterview: Number,
      readinessScore: Number,
      improvementPlan: [String]
    }
  },
  { timestamps: true }
);

historySchema.index({ studentId: 1, createdAt: -1 });
export default mongoose.model("ReadinessHistory", historySchema);
