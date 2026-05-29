export function calculateCgpa(entries: { gpa: number; credits: number }[]) {
  const totalCredits = entries.reduce((sum, entry) => sum + entry.credits, 0);
  if (totalCredits === 0) return 0;

  const totalPoints = entries.reduce(
    (sum, entry) => sum + entry.gpa * entry.credits,
    0,
  );

  return totalPoints / totalCredits;
}
