import FieldError from "./FieldError";

export default function RadioGroup({
  legend,
  required = false,
  error,
  errorId,
  children,
}) {
  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <legend className="mb-2 text-sm font-medium">
        {legend}
        {required && <span className="text-rose-600"> *</span>}
      </legend>
      <div
        className={`rounded-xl bg-[#fde8ee] p-3 ${
          error ? "ring-2 ring-rose-400" : ""
        }`}
      >
        <div className="flex flex-col">{children}</div>
      </div>
      <FieldError id={errorId} message={error} />
    </fieldset>
  );
}
