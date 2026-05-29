import { Trash2 } from "lucide-react";
import type { CourseEntry } from "../../features/calculator/types/calculator.types";

type CourseRowProps = {
  course: CourseEntry;
  onChange: (id: string, field: keyof CourseEntry, value: string) => void;
  onRemove: (id: string) => void;
  canRemove: boolean;
};

export function CourseRow({
  course,
  onChange,
  onRemove,
  canRemove,
}: CourseRowProps) {
  return (
    <div className="grid gap-3 md:grid-cols-[1.5fr_1fr_1fr] items-center py-3">
      <input
        className="input-field"
        type="text"
        value={course.name}
        onChange={(event) => onChange(course.id, "name", event.target.value)}
        placeholder="Course name"
      />
      <input
        className="input-field"
        type="number"
        min="0"
        max="100"
        step="0.1"
        value={course.grade}
        onChange={(event) => onChange(course.id, "grade", event.target.value)}
        placeholder="Score (0-100)"
      />
      <div className="grid gap-3 md:grid-cols-[1fr_auto]">
        <input
          className="input-field"
          type="number"
          min="0"
          step="0.5"
          value={course.credits}
          onChange={(event) =>
            onChange(course.id, "credits", event.target.value)
          }
          placeholder="Credits"
        />
        {canRemove ? (
          <button
            type="button"
            onClick={() => onRemove(course.id)}
            className="button-remove"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        ) : null}
      </div>
    </div>
  );
}
