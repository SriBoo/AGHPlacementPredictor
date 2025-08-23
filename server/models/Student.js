const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  name: String,
  aptitude: Number,
  coding: Number,
  resume: Number,
  interview: Number,
  readiness: Number, // final score
  plan: [String],    // improvement suggestions
  history: [
    {
      readiness: Number,
      plan: [String],
      date: { type: Date, default: Date.now }
    }
  ]
});

module.exports = mongoose.model('Student', StudentSchema);