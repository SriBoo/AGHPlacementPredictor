const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// ✅ Seed route — creates a sample student
router.get('/seed', async (req, res) => {
  try {
    const student = new Student({
      name: 'Sri',
      aptitude: 60,
      coding: 80,
      resume: 70,
      interview: 78
    });
    await student.save();
    res.json(student); // Copy _id for frontend
  } catch (err) {
    res.status(500).json({ error: 'Failed to seed student', details: err.message });
  }
});

// ✅ Get student by MongoDB _id
router.get('/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(400).json({ error: 'Invalid ID format', details: err.message });
  }
});

module.exports = router;