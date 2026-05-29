type GradeSelectorProps = {
  scale: number;
  value: number;
  onChange: (value: number) => void;
};

export function GradeSelector({ scale, value, onChange }: GradeSelectorProps) {
  return (
    <label className="block w-full">
      <span className="text-sm font-medium text-slate-700">Scale</span>
      <input
        type="range"
        min="0"
        max={scale}
        step="0.1"
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-2 w-full"
      />
    </label>
  );
}
