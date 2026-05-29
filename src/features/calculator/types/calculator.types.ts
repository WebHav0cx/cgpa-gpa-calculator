export type CourseEntry = {
  id: string;
  name: string;
  grade: string;
  credits: string;
};

export type SemesterEntry = {
  id: string;
  label: string;
  gpa: string;
  credits: string;
};

export type CalculatorResult = {
  value: number;
  label: string;
};
