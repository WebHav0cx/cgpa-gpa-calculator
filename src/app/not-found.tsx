import Link from "next/link";
import { AppShell } from "../components/layout/AppShell";

export default function NotFoundPage() {
  return (
    <AppShell>
      <main className="page-shell min-h-screen py-20">
        <div className="rounded-[2rem] border border-slate-200 bg-white/90 p-10 shadow-lg dark:border-slate-800 dark:bg-slate-900/95 dark:text-slate-100">
          <h1 className="text-4xl font-semibold">Page not found</h1>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            The page you are looking for does not exist. Return to the home page
            to continue.
          </p>
          <Link href="/" className="button-primary mt-6 inline-flex">
            Go home
          </Link>
        </div>
      </main>
    </AppShell>
  );
}
