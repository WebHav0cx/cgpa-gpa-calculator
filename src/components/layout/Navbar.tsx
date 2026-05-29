import Link from "next/link";
import { routes } from "../../constants/routes";
import { ThemeToggle } from "../../components/ui/ThemeToggle";

const navLinks = [
  { href: routes.calculator.gpa, label: "GPA" },
  { href: routes.calculator.cgpa, label: "CGPA" },
  { href: routes.about, label: "About" },
  { href: routes.contact, label: "Contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/90">
      <div className="page-shell flex flex-wrap items-center justify-between gap-4 py-4">
        <Link
          href={routes.home}
          className="text-lg font-semibold text-slate-900 dark:text-slate-100"
        >
          GPA Calculator
        </Link>
        <nav className="flex items-center gap-3">
          <div className="flex flex-wrap gap-3 text-sm font-medium text-slate-600 dark:text-slate-300">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
          <div className="ml-4">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
