export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold uppercase tracking-wide transition-colors duration-200";
  const variants = {
    primary: "bg-beast-red text-white hover:bg-beast-redDark",
    outline:
      "border border-white text-white hover:bg-white hover:text-beast-black",
    dark: "bg-beast-black text-white hover:bg-beast-red",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
