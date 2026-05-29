import type { CourseEntry } from "../../features/calculator/types/calculator.types";
import { CourseRow } from "./CourseRow";

type CourseFormProps = {
  courses: CourseEntry[];
  onChange: (id: string, field: keyof CourseEntry, value: string) => void;
  onRemove: (id: string) => void;
  onAdd: () => void;
};

export function CourseForm({
  courses,
  onChange,
  onRemove,
  onAdd,
}: CourseFormProps) {
  return (
    <div className="space-y-4">
      {courses.map((course) => (
        <CourseRow
          key={course.id}
          course={course}
          onChange={onChange}
          onRemove={onRemove}
          canRemove={courses.length > 1}
        />
      ))}
      <button type="button" className="button-secondary" onClick={onAdd}>
        Add course
      </button>
    </div>
  );
}
