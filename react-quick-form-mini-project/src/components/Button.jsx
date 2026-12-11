const variantClassNames = {
  primary:
    "rounded-lg bg-rose-700 px-4 py-2.5 font-medium text-white transition hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700",
  secondary:
    "rounded-lg border border-stone-300 bg-white px-4 py-2.5 font-medium text-stone-700 transition hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-400",
};

export default function Button({
  type = "button",
  variant = "primary",
  className = "",
  onClick,
  children,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${variantClassNames[variant]} ${className}`.trim()}
    >
      {children}
    </button>
  );
}
