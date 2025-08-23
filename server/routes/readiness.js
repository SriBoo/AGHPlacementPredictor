const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const calculateReadiness = require('../utils/calculateReadiness');
const generatePlan = require('../utils/generatePlan');

router.get('/:id', async (req, res) => {
  const student = await Student.findById(req.params.id);
  const score = calculateReadiness(student);
  const plan = generatePlan(student);

  student.readinessScore = score;
  student.improvementPlan = plan;
  student.history.push({ score, plan });
  await student.save();

  res.json({ score, plan });
});

module.exports = router;