type CardProps = {
  title: string;
  description: string;
  children?: React.ReactNode;
  className?: string;
};

export function Card({
  title,
  description,
  children,
  className = "",
}: CardProps) {
  return (
    <section className={`card rounded-[1.75rem] p-6 ${className}`}>
      <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
        {title}
      </h2>
      <p className="mt-2 text-slate-600 dark:text-slate-400">{description}</p>
      <div className="mt-6">{children}</div>
    </section>
  );
}
