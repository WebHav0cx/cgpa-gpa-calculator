"use client";

import { useMemo, useState } from "react";
import { Card } from "../../../components/ui/Card";
import { SemesterForm } from "../../../components/calculator/SemesterForm";
import { CgpaResultCard } from "../../../components/calculator/CgpaResultCard";
import type { SemesterEntry } from "../../../features/calculator/types/calculator.types";
import { gradeScales } from "../../../constants/gradeScale";

const initialSemester = (): SemesterEntry => ({
  id: crypto.randomUUID?.() ?? `semester-${Date.now()}`,
  label: "",
  gpa: "",
  credits: "15",
});

function calculateWeightedAverage(entries: { gpa: number; credits: number }[]) {
  const totalCredits = entries.reduce((sum, item) => sum + item.credits, 0);
  if (totalCredits === 0) return 0;
  return (
    entries.reduce((sum, item) => sum + item.gpa * item.credits, 0) /
    totalCredits
  );
}

export default function CgpaPage() {
  const scaleOptions = [...gradeScales, "custom"] as const;
  const [selectedScale, setSelectedScale] =
    useState<(typeof scaleOptions)[number]>(4);
  const [customScale, setCustomScale] = useState("4");
  const [semesters, setSemesters] = useState<SemesterEntry[]>([
    initialSemester(),
    initialSemester(),
  ]);

  const scale = useMemo(
    () =>
      selectedScale === "custom"
        ? Math.max(Number(customScale) || 4, 0)
        : Number(selectedScale),
    [customScale, selectedScale],
  );

  const cumulativeCgpa = useMemo(() => {
    const entries = semesters.map((semester) => ({
      gpa: Math.min(Number(semester.gpa) || 0, scale),
      credits: Math.max(Number(semester.credits) || 0, 0),
    }));
    return calculateWeightedAverage(entries);
  }, [semesters, scale]);

  const handleSemesterChange = (
    id: string,
    field: keyof SemesterEntry,
    value: string,
  ) => {
    setSemesters((current) =>
      current.map((semester) =>
        semester.id === id ? { ...semester, [field]: value } : semester,
      ),
    );
  };

  const addSemester = () =>
    setSemesters((current) => [...current, initialSemester()]);
  const removeSemester = (id: string) =>
    setSemesters((current) => current.filter((semester) => semester.id !== id));

  return (
    <div className="flex flex-col gap-6">
      <div className="">
        <h1 className="text-4xl font-semibold">Cumulative CGPA</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Track cumulative performance across multiple semesters.
        </p>
      </div>

      <Card
        title="Scale"
        description="Choose the grading scale used for GPA entries."
      >
        <div className="grid gap-3 sm:grid-cols-5">
          {gradeScales.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setSelectedScale(value)}
              className={`button-secondary ${
                selectedScale === value
                  ? "bg-sky-700 text-white shadow-lg shadow-sky-500/20"
                  : "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100"
              }`}
            >
              {value}.0
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSelectedScale("custom")}
            className={`button-secondary ${
              selectedScale === "custom"
                ? "bg-sky-700 text-white shadow-lg shadow-sky-500/20"
                : "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100"
            }`}
          >
            Custom
          </button>
        </div>
        {selectedScale === "custom" ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto] items-center">
            <input
              className="input-field"
              type="number"
              min="1"
              step="0.1"
              value={customScale}
              onChange={(event) => setCustomScale(event.target.value)}
              placeholder="Custom point scale"
            />
            <span className="text-sm text-slate-600 dark:text-slate-400">
              max point
            </span>
          </div>
        ) : null}
      </Card>

      <Card
        title="Semesters"
        description="Enter completed semester GPAs and credit loads."
      >
        <div className="list-header grid gap-3 md:grid-cols-[1.5fr_1fr_1fr] font-semibold text-slate-600">
          <span>Semester</span>
          <span>GPA</span>
          <span>Credits</span>
        </div>
        {semesters.map((semester) => (
          <SemesterForm
            key={semester.id}
            semester={semester}
            onChange={handleSemesterChange}
            onRemove={removeSemester}
            canRemove={semesters.length > 1}
          />
        ))}
        <button
          type="button"
          className="button-secondary"
          onClick={addSemester}
        >
          Add semester
        </button>
      </Card>

      <CgpaResultCard value={cumulativeCgpa} />
    </div>
  );
}
