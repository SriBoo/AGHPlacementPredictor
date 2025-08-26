export const WEIGHTS = {
  aptitude: 0.25,
  coding: 0.35,
  resume: 0.20,
  mockInterview: 0.20
};

export function calculateReadiness({ aptitude, coding, resume, mockInterview }) {
  const raw =
    aptitude * WEIGHTS.aptitude +
    coding * WEIGHTS.coding +
    resume * WEIGHTS.resume +
    mockInterview * WEIGHTS.mockInterview;
  return Math.round(raw);
}

export function generateImprovementPlan({ aptitude, coding, resume, mockInterview }) {
  const plan = [];
  if (aptitude < 60) plan.push("Improve aptitude speed & accuracy (daily timed practice).");
  if (coding < 60) plan.push("Practice DSA basics + 2 coding problems/day.");
  if (resume < 60) plan.push("Strengthen resume with 2 project case studies.");
  if (mockInterview < 60) plan.push("Do 3 mock interviews; focus on communication & HR.");
  if (!plan.length) plan.push("Great job! Maintain consistency and attempt company mocks.");
  return plan;
}
