import { AppShell } from "../../components/layout/AppShell";
import { Sidebar } from "../../components/layout/Sidebar";

export default function CalculatorLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell>
      <section className="page-shell grid gap-8 lg:grid-cols-[280px_1fr] py-20">
        <Sidebar />
        <div>{children}</div>
      </section>
    </AppShell>
  );
}
