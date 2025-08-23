module.exports = function generatePlan(student) {
  const plan = [];

  if ((student.aptitude || 0) < 60) plan.push('Improve aptitude speed');
  if ((student.coding || 0) < 60) plan.push('Practice DSA basics');
  if ((student.resume || 0) < 60) plan.push('Strengthen resume projects');
  if ((student.interview || 0) < 60) plan.push('Review mock interview feedback');

  return plan;
};