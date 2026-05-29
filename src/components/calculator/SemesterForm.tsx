import { Trash2 } from "lucide-react";
import type { SemesterEntry } from "../../features/calculator/types/calculator.types";

type SemesterFormProps = {
  semester: SemesterEntry;
  onChange: (id: string, field: keyof SemesterEntry, value: string) => void;
  onRemove: (id: string) => void;
  canRemove: boolean;
};

export function SemesterForm({
  semester,
  onChange,
  onRemove,
  canRemove,
}: SemesterFormProps) {
  return (
    <div className="grid gap-3 md:grid-cols-[1.5fr_1fr_1fr] items-center py-3">
      <input
        className="input-field"
        type="text"
        value={semester.label}
        onChange={(event) => onChange(semester.id, "label", event.target.value)}
        placeholder="Semester name"
      />
      <input
        className="input-field"
        type="number"
        min="0"
        step="0.01"
        value={semester.gpa}
        onChange={(event) => onChange(semester.id, "gpa", event.target.value)}
        placeholder="GPA"
      />
      <div className="grid gap-3 md:grid-cols-[1fr_auto]">
        <input
          className="input-field"
          type="number"
          min="0"
          step="0.5"
          value={semester.credits}
          onChange={(event) =>
            onChange(semester.id, "credits", event.target.value)
          }
          placeholder="Credits"
        />
        {canRemove ? (
          <button
            type="button"
            onClick={() => onRemove(semester.id)}
            className="button-remove hover:bg-red-500 hover:text-white p-4 rounded-md transition-colors"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        ) : null}
      </div>
    </div>
  );
}
