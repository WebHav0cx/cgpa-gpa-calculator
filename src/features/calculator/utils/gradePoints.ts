export const gradePointMap = {
  A: 4.0,
  B: 3.0,
  C: 2.0,
  D: 1.0,
  F: 0.0,
} as const;

export type LetterGrade = keyof typeof gradePointMap;

export function parseLetterGrade(grade: string) {
  const normalized = grade.trim().toUpperCase() as LetterGrade;
  return gradePointMap[normalized] ?? null;
}
