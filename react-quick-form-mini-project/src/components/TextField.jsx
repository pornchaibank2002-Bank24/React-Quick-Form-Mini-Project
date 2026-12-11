import FieldError from "./FieldError";

export default function TextField({
  id,
  label,
  name,
  type = "text",
  value,
  onChange,
  error,
  placeholder,
  autoComplete,
  required = false,
  hint,
  multiline = false,
  rows = 4,
}) {
  const errorId = `${id}-error`;
  const controlClassName = `w-full rounded-lg border bg-white px-3 py-2.5 text-stone-900 outline-none transition focus:ring-2 ${
    error
      ? "border-rose-400 focus:border-rose-400 focus:ring-rose-200"
      : "border-stone-300 focus:border-rose-400 focus:ring-rose-200"
  }`;

  return (
    <label className="block" htmlFor={id}>
      <span className="mb-1.5 flex items-baseline justify-between gap-3 text-sm font-medium">
        <span>
          {label}
          {required && <span className="text-rose-600"> *</span>}
        </span>
        {hint && (
          <span className="text-xs font-normal text-stone-500">{hint}</span>
        )}
      </span>
      {multiline ? (
        <textarea
          id={id}
          name={name}
          value={value}
          rows={rows}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={controlClassName}
          onChange={onChange}
        />
      ) : (
        <input
          id={id}
          type={type}
          name={name}
          value={value}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={controlClassName}
          onChange={onChange}
        />
      )}
      <FieldError id={errorId} message={error} />
    </label>
  );
}
