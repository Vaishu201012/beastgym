export default function FacilityCard({ image, title }) {
  return (
    <div className="relative group overflow-hidden">
      <img
        src={image}
        alt={title}
        className="w-full h-44 sm:h-52 object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <p className="absolute bottom-3 left-3 text-white text-xs font-semibold uppercase tracking-wide">
        {title}
      </p>
    </div>
  );
}
