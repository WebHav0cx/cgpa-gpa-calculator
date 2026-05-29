import { useMemo, useState } from "react";
import { getCumulativeCgpa } from "../services/calculator.service";
import type { SemesterEntry } from "../types/calculator.types";

export function useCgpaCalculator(initialSemesters: SemesterEntry[]) {
  const [semesters, setSemesters] = useState(initialSemesters);

  const cumulativeCgpa = useMemo(() => {
    const entries = semesters.map((semester) => ({
      gpa: Number(semester.gpa) || 0,
      credits: Number(semester.credits) || 0,
    }));

    return getCumulativeCgpa(entries);
  }, [semesters]);

  return {
    semesters,
    setSemesters,
    cumulativeCgpa,
  };
}
