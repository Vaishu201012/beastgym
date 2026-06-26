export default function Input({ label, unit, ...props }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs uppercase tracking-wide text-gray-300">
        {label}
      </label>
      <div className="relative">
        <input
          className="w-full bg-white/10 border border-white/20 text-white px-4 py-2.5 text-sm focus:outline-none focus:border-beast-red placeholder:text-gray-400"
          {...props}
        />
        {unit && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
            {unit}
          </span>
        )}
      </div>
    </div>
  );
}
