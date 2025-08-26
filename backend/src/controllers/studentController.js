import Student from "../models/Student.js";
import History from "../models/ReadinessHistory.js";
import { calculateReadiness, generateImprovementPlan } from "../utils/scoring.js";

export async function computeReadiness(req, res) {
  try {
    const readinessScore = calculateReadiness(req.body);
    const improvementPlan = generateImprovementPlan(req.body);
    return res.json({ readinessScore, improvementPlan });
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
}

export async function createStudent(req, res) {
  try {
    const readinessScore = calculateReadiness(req.body);
    const improvementPlan = generateImprovementPlan(req.body);

    const student = await Student.create({
      ...req.body,
      readinessScore,
      improvementPlan
    });

    await History.create({
      studentId: student._id,
      snapshot: {
        aptitude: student.aptitude,
        coding: student.coding,
        resume: student.resume,
        mockInterview: student.mockInterview,
        readinessScore,
        improvementPlan
      }
    });

    return res.status(201).json(student);
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
}


export async function getStudent(req, res) {
  const { id } = req.params;
  const s = await Student.findById(id);
  if (!s) return res.status(404).json({ error: "Student not found" });
  return res.json(s);
}


export async function getStudentHistory(req, res) {
  const { id } = req.params;
  const items = await History.find({ studentId: id }).sort({ createdAt: -1 }).limit(20);
  return res.json(items);
}
