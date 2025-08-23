const Student = require('../models/Student');
const calculateScore = require('../utils/calculateScore');
const generatePlan = require('../utils/generatePlan');

exports.getScore = async (req, res) => {
  const student = await Student.findById(req.params.id);
  const readiness = calculateScore(student);
  const plan = generatePlan(student);

  student.readiness = readiness;
  student.plan = plan;
  student.history.push({ readiness, plan });
  await student.save();

  res.json({ ...student._doc, readiness, plan });
};