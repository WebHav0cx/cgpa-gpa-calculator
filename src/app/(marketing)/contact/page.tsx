import Link from "next/link";
import { AppShell } from "../../../components/layout/AppShell";
import { routes } from "../../../constants/routes";

export default function ContactPage() {
  return (
    <AppShell>
      <main className="page-shell min-h-screen py-20">
        <article className="rounded-[2rem] border border-slate-200 bg-white/90 p-10 shadow-lg dark:border-slate-800 dark:bg-slate-900/95 dark:text-slate-100">
          <h1 className="text-4xl font-semibold">Contact</h1>
          <p className="mt-4 text-slate-600 leading-8 dark:text-slate-400">
            Have questions or feedback? Send us a message via email at
            <strong> unknown@app</strong> and we will respond as soon as
            possible.
          </p>
          <Link href={routes.home} className="button-primary mt-8 inline-flex">
            Back to home
          </Link>
        </article>
      </main>
    </AppShell>
  );
}
