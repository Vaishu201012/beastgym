export default function SkillBar({ label, percent }) {
  return (
    <div className="mb-5">
      <div className="flex justify-between text-xs uppercase tracking-wide text-beast-black mb-2">
        <span className="font-medium">{label}</span>
        <span className="text-beast-gray">{percent}%</span>
      </div>
      <div className="h-1.5 bg-gray-200">
        <div
          className="h-1.5 bg-beast-red"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
