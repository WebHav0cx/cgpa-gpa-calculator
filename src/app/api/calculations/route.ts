import { NextRequest, NextResponse } from "next/server";
import { calculateGpa } from "../../../features/calculator/utils/calculateGpa";
import { calculateCgpa } from "../../../features/calculator/utils/calculateCgpa";

export async function POST(request: NextRequest) {
  const payload = await request.json();
  const type = payload.type as "gpa" | "cgpa";

  if (type === "gpa") {
    return NextResponse.json({ result: calculateGpa(payload.entries ?? []) });
  }

  if (type === "cgpa") {
    return NextResponse.json({ result: calculateCgpa(payload.entries ?? []) });
  }

  return NextResponse.json(
    { error: "Invalid calculation type." },
    { status: 400 },
  );
}
