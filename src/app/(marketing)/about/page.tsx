import Link from "next/link";
import { AppShell } from "../../../components/layout/AppShell";
import { routes } from "../../../constants/routes";

export default function AboutPage() {
  return (
    <AppShell>
      <main className="page-shell min-h-screen py-20">
        <article className="rounded-[2rem] border border-slate-200 bg-white/90 p-10 shadow-lg dark:border-slate-800 dark:bg-slate-900/95 dark:text-slate-100">
          <h1 className="text-4xl font-semibold">About CGPA Calculator</h1>
          <p className="mt-4 text-slate-600 leading-8 dark:text-slate-400">
            CGPA Calculator is a lightweight GPA and CGPA calculator built to
            help students calculate grades across multiple grading scales. The
            app supports semester GPA computations, cumulative averages, and
            clean mobile-first navigation.
          </p>
          <Link href={routes.home} className="button-primary mt-8 inline-flex">
            Back to home
          </Link>
        </article>
      </main>
    </AppShell>
  );
}
