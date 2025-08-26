import { Router } from "express";
import {
  computeReadiness,
  createStudent,
  getStudent,
  getStudentHistory
} from "../controllers/studentController.js";

const router = Router();

router.post("/readiness", computeReadiness);
router.post("/students", createStudent);
router.get("/student/:id", getStudent);
router.get("/student/:id/history", getStudentHistory);

export default router;
