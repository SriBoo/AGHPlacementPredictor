module.exports = function calculateScore(student) {
  const weights = {
    aptitude: 0.25,
    coding: 0.35,
    resume: 0.2,
    interview: 0.2
  };

  const score =
    (student.aptitude || 0) * weights.aptitude +
    (student.coding || 0) * weights.coding +
    (student.resume || 0) * weights.resume +
    (student.interview || 0) * weights.interview;

  return Math.round(score);
};