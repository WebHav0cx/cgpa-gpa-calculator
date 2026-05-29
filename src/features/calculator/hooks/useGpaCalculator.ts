import { useMemo, useState } from "react";
import { getSemesterGpa } from "../services/calculator.service";
import type { CourseEntry } from "../types/calculator.types";

export function useGpaCalculator(initialCourses: CourseEntry[]) {
  const [courses, setCourses] = useState(initialCourses);

  const semesterGpa = useMemo(() => {
    const entries = courses.map((course) => ({
      grade: Number(course.grade) || 0,
      credits: Number(course.credits) || 0,
    }));

    return getSemesterGpa(entries);
  }, [courses]);

  return {
    courses,
    setCourses,
    semesterGpa,
  };
}
