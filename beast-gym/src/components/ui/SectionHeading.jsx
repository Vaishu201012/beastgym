export default function SectionHeading({ eyebrow, title, light = false }) {
  return (
    <div className="text-center mb-10">
      {eyebrow && (
        <p className="text-beast-red font-semibold uppercase tracking-widest text-xs mb-2">
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-heading uppercase text-3xl md:text-4xl font-bold tracking-wide ${
          light ? "text-white" : "text-beast-black"
        }`}
      >
        {title}
      </h2>
      <div className="w-12 h-1 bg-beast-red mx-auto mt-4" />
    </div>
  );
}
