export const gradeScales = [4, 5, 7, 10] as const;
export type GradeScale = (typeof gradeScales)[number];
