import { clamp } from "../../../lib/validators";

export function calculateGpa(entries: { grade: number; credits: number }[]) {
  const totalCredits = entries.reduce((sum, entry) => sum + entry.credits, 0);
  if (totalCredits === 0) return 0;

  const totalPoints = entries.reduce(
    (sum, entry) => sum + entry.grade * entry.credits,
    0,
  );

  return totalPoints / totalCredits;
}
