"use client";

import { useMemo, useState } from "react";
import { Card } from "../../../components/ui/Card";
import { CourseForm } from "../../../components/calculator/CourseForm";
import { GpaResultCard } from "../../../components/calculator/GpaResultCard";
import { gradeScales } from "../../../constants/gradeScale";
import type { CourseEntry } from "../../../features/calculator/types/calculator.types";
import {
  AStartThreshold,
  convertScoreToPoint,
  generateGradeBoundaries,
  GradeBoundary,
  PointScale,
} from "../../../features/calculator/gradeBoundaries";

const initialCourse = (): CourseEntry => ({
  id: crypto.randomUUID?.() ?? `course-${Date.now()}`,
  name: "",
  grade: "",
  credits: "3",
});

function calculateWeightedAverage(
  entries: { grade: number; credits: number }[],
) {
  const totalCredits = entries.reduce((sum, item) => sum + item.credits, 0);
  if (totalCredits === 0) return 0;
  return (
    entries.reduce((sum, item) => sum + item.grade * item.credits, 0) /
    totalCredits
  );
}

export default function GpaPage() {
  const [selectedScale, setSelectedScale] = useState<
    (typeof gradeScales)[number] | "custom"
  >(4);
  const [customScale, setCustomScale] = useState("4");
  const [selectedBoundary, setSelectedBoundary] = useState<
    AStartThreshold | "custom"
  >(70);
  const [customBoundary, setCustomBoundary] = useState("70");
  const [courses, setCourses] = useState<CourseEntry[]>([
    initialCourse(),
    initialCourse(),
  ]);

  const pointScale = useMemo(() => {
    if (selectedScale === "custom") {
      const parsed = Number(customScale);
      return parsed > 0 ? parsed : 4;
    }
    return Number(selectedScale);
  }, [selectedScale, customScale]);

  const aStartThreshold = useMemo(() => {
    if (selectedBoundary === "custom") {
      const parsed = Number(customBoundary);
      return parsed >= 0 && parsed <= 100 ? parsed : 70;
    }
    return Number(selectedBoundary) as AStartThreshold;
  }, [selectedBoundary, customBoundary]);

  const gradeBoundaries = useMemo(
    () => generateGradeBoundaries(pointScale, aStartThreshold),
    [pointScale, aStartThreshold],
  );

  const validationMessages = useMemo(() => {
    const messages: string[] = [];

    if (selectedScale === "custom") {
      const parsed = Number(customScale);
      if (parsed <= 0 || parsed > 20 || Number.isNaN(parsed)) {
        messages.push("Custom point scale must be a positive number up to 20.");
      }
    }

    if (selectedBoundary === "custom") {
      const parsed = Number(customBoundary);
      if (parsed < 0 || parsed > 100 || Number.isNaN(parsed)) {
        messages.push("Custom A-start threshold must be between 0 and 100.");
      }
    }

    courses.forEach((course, index) => {
      const score = Number(course.grade);
      const credits = Number(course.credits);

      if (
        course.grade !== "" &&
        (score < 0 || score > 100 || Number.isNaN(score))
      ) {
        messages.push(`Course ${index + 1}: score must be between 0 and 100.`);
      }

      if (course.credits !== "" && (credits <= 0 || Number.isNaN(credits))) {
        messages.push(
          `Course ${index + 1}: credit value must be greater than 0.`,
        );
      }
    });

    return messages;
  }, [courses, customBoundary, customScale, selectedBoundary, selectedScale]);

  const semesterGpa = useMemo(() => {
    const entries = courses.map((course) => {
      const score = Number(course.grade);
      const credits = Math.max(Number(course.credits) || 0, 0);
      const gradePoint = convertScoreToPoint(score, gradeBoundaries);
      return {
        grade: gradePoint,
        credits,
      };
    });
    return calculateWeightedAverage(entries);
  }, [courses, gradeBoundaries]);

  const handleCourseChange = (
    id: string,
    field: keyof CourseEntry,
    value: string,
  ) => {
    setCourses((current) =>
      current.map((course) =>
        course.id === id ? { ...course, [field]: value } : course,
      ),
    );
  };

  const addCourse = () =>
    setCourses((current) => [...current, initialCourse()]);
  const removeCourse = (id: string) =>
    setCourses((current) => current.filter((course) => course.id !== id));

  return (
    <div className="flex flex-col gap-6">
      <div className="">
        <h1 className="text-4xl font-semibold">Semester GPA</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Use your course scores and credits to calculate semester performance.
        </p>
      </div>

      <Card
        title="Grading settings"
        description="Choose a point scale and letter-grade boundary threshold."
      >
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Point scale
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Select the maximum grade point for this semester.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-5">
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
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Grade boundary
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Pick the A-start threshold for letter-grade boundaries.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-4">
              {[70, 80, 90].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setSelectedBoundary(value as AStartThreshold)}
                  className={`button-secondary ${
                    selectedBoundary === value
                      ? "bg-sky-700 text-white shadow-lg shadow-sky-500/20"
                      : "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100"
                  }`}
                >
                  A starts at {value}%
                </button>
              ))}
              <button
                type="button"
                onClick={() => setSelectedBoundary("custom")}
                className={`button-secondary ${
                  selectedBoundary === "custom"
                    ? "bg-sky-700 text-white shadow-lg shadow-sky-500/20"
                    : "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100"
                }`}
              >
                Custom
              </button>
            </div>
            {selectedBoundary === "custom" ? (
              <div className="grid gap-3 sm:grid-cols-[1fr_auto] items-center">
                <input
                  className="input-field"
                  type="number"
                  min="0"
                  max="100"
                  step="1"
                  value={customBoundary}
                  onChange={(event) => setCustomBoundary(event.target.value)}
                  placeholder="A starts at %"
                />
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  threshold
                </span>
              </div>
            ) : null}
          </div>
        </div>
      </Card>

      <Card
        title="Grade boundary preview"
        description={`Point Scale: ${pointScale.toFixed(1)} • A starts at: ${aStartThreshold}%`}
      >
        <div className="space-y-3">
          {gradeBoundaries.map((boundary) => (
            <div
              key={boundary.id}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-semibold">{boundary.grade}</span>
                <span className="text-slate-600 dark:text-slate-400">
                  {boundary.min}–{boundary.max}
                </span>
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  {boundary.point}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card
        title="Courses"
        description="Enter course scores and credit values. Scores are percent values from 0 to 100."
      >
        <div className="list-header grid gap-3 md:grid-cols-[1.5fr_1fr_1fr] font-semibold text-slate-600">
          <span>Course</span>
          <span>Score</span>
          <span>Credits</span>
        </div>
        <CourseForm
          courses={courses}
          onChange={handleCourseChange}
          onRemove={removeCourse}
          onAdd={addCourse}
        />
        {validationMessages.length > 0 ? (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-700/60 dark:bg-red-950/70 dark:text-red-200">
            {validationMessages.map((message) => (
              <p key={message}>{message}</p>
            ))}
          </div>
        ) : null}
      </Card>

      <GpaResultCard value={semesterGpa} />
    </div>
  );
}
