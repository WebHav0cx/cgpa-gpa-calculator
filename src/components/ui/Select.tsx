type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
};

export function Select({
  label,
  className = "",
  children,
  ...props
}: SelectProps) {
  return (
    <label className="block w-full">
      {label ? (
        <span className="text-sm font-medium text-slate-700">{label}</span>
      ) : null}
      <select className={`input-field mt-2 ${className}`} {...props}>
        {children}
      </select>
    </label>
  );
}
