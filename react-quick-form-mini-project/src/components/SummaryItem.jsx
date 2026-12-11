export default function SummaryItem({ label, children, valueClassName = "font-medium" }) {
  return (
    <div className="grid gap-1 py-3 sm:grid-cols-[8rem_1fr] sm:gap-4">
      <dt className="text-sm text-stone-500">{label}</dt>
      <dd className={valueClassName}>{children}</dd>
    </div>
  );
}
