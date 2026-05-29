export type PointScale = 4 | 5 | 7 | 10;
export type AStartThreshold = 70 | 80 | 90;

export type GradeBoundary = {
  id: string;
  min: number;
  max: number;
  grade: string;
  point: number;
};

const scoreRange = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const gradeLetters = (pointScale: number) =>
  pointScale === 4 ? ["A", "B", "C", "D"] : ["A", "B", "C", "D", "E"];

const thresholdStarts = (
  aStartThreshold: number,
  letterCount: number,
): number[] => {
  if (letterCount === 4) {
    if (aStartThreshold === 70) return [70, 60, 50, 45];
    if (aStartThreshold === 80) return [80, 70, 60, 50];
    return [90, 80, 70, 60];
  }

  if (aStartThreshold === 70) return [70, 60, 50, 45, 40];
  if (aStartThreshold === 80) return [80, 70, 60, 50, 40];
  return [90, 80, 70, 60, 50];
};

const gradePoints = (pointScale: number, letterCount: number) => {
  const step = Math.max(1, Math.round(pointScale / (letterCount - 1)));
  const points = Array.from({ length: letterCount }, (_, index) =>
    Math.max(pointScale - step * index, 1),
  );

  return points;
};

export function generateGradeBoundaries(
  pointScale: number,
  aStartThreshold: number,
): GradeBoundary[] {
  const letters = gradeLetters(pointScale);
  const thresholds = thresholdStarts(aStartThreshold, letters.length);
  const points = gradePoints(pointScale, letters.length);

  const normalizedThresholds = thresholds.map((start) =>
    scoreRange(start, 0, 100),
  );

  const boundaries: GradeBoundary[] = letters.map((grade, index) => {
    const min = normalizedThresholds[index];
    const max = index === 0 ? 100 : normalizedThresholds[index - 1] - 1;

    return {
      id: `${grade}-${min}`,
      grade,
      min,
      max,
      point: points[index],
    };
  });

  const lastMin = normalizedThresholds[normalizedThresholds.length - 1];
  boundaries.push({
    id: `F-0`,
    grade: "F",
    min: 0,
    max: lastMin - 1,
    point: 0,
  });

  return boundaries;
}

export function convertScoreToPoint(
  score: number,
  boundaries: GradeBoundary[],
): number {
  const value = scoreRange(score, 0, 100);
  const match = boundaries.find(
    (boundary) => value >= boundary.min && value <= boundary.max,
  );
  return match?.point ?? 0;
}
