import Link from "next/link";
import { AppShell } from "../components/layout/AppShell";
import { Card } from "../components/ui/Card";
import { routes } from "../constants/routes";

export default function HomePage() {
  return (
    <AppShell>
      <section className="page-shell min-h-screen py-20">
        <div className="hero-panel">
          <div>
            <p className="eyebrow">Welcome to CGPA CALCULATOR</p>
            <h1 className="text-5xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              Calculate GPA and CGPA with clarity.
            </h1>
            <p className="lead-copy">
              Enter your grades and credits, and switch between multiple scales
              to see your semester GPA and cumulative CGPA in real time.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Card
              title="Semester GPA"
              description="Use course grades and credits to compute your GPA."
            >
              <Link href={routes.calculator.gpa} className="button-primary">
                Open GPA calculator
              </Link>
            </Card>
            <Card
              title="Cumulative CGPA"
              description="Calculate your overall CGPA across semesters."
            >
              <Link href={routes.calculator.cgpa} className="button-primary">
                Open CGPA calculator
              </Link>
            </Card>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
