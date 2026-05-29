import { calculateCgpa } from "../utils/calculateCgpa";
import { calculateGpa } from "../utils/calculateGpa";

export function getSemesterGpa(entries: { grade: number; credits: number }[]) {
  return calculateGpa(entries);
}

export function getCumulativeCgpa(entries: { gpa: number; credits: number }[]) {
  return calculateCgpa(entries);
}
