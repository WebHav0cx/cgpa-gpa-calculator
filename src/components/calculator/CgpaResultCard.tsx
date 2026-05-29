type CgpaResultCardProps = {
  value: number;
};

export function CgpaResultCard({ value }: CgpaResultCardProps) {
  return (
    <div className="result-card rounded-2xl border border-sky-100 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-950">
      <p className="text-sm text-slate-600 dark:text-slate-400">
        Cumulative CGPA
      </p>
      <strong className="mt-2 block text-3xl font-semibold text-slate-900 dark:text-slate-100">
        {value.toFixed(2)}
      </strong>
    </div>
  );
}
