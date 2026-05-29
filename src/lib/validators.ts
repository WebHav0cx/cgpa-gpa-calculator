export function isPositiveNumber(value: number) {
  return Number.isFinite(value) && value >= 0;
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}
