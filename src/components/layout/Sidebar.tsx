import Link from "next/link";
import { routes } from "../../constants/routes";

export function Sidebar() {
  return (
    <aside className="sidebar rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-[0_16px_40px_rgba(15,23,42,0.08)] dark:border-slate-800/80 dark:bg-slate-900/95">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
        Calculator
      </h2>
      <nav className="mt-4 space-y-3 text-sm">
        <Link
          href={routes.calculator.gpa}
          className="block text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100"
        >
          Semester GPA
        </Link>
        <Link
          href={routes.calculator.cgpa}
          className="block text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100"
        >
          Cumulative CGPA
        </Link>
        <Link
          href={routes.calculator.history}
          className="block text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100"
        >
          History
        </Link>
      </nav>
    </aside>
  );
}

// TODO: the sidebar should colapse from left to right on the side and on the laptop view it should be very close to the screen not the gap i am seeing right now.
