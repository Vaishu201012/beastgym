import Header from "../layout/Header";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-beast-black min-h-[520px] md:min-h-[640px] flex items-center overflow-hidden"
    >
      <img
        src="https://images.unsplash.com/photo-1571388208497-71bedc66e932?q=80&w=1600&auto=format&fit=crop"
        alt="Gym training"
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-beast-black via-beast-black/70 to-transparent" />

      <Header />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full pt-24">
        <div className="max-w-xl">
          <button
            className="flex items-center gap-3 text-white mb-6 group"
            aria-label="Play intro video"
          >
            <span className="w-12 h-12 rounded-full border border-white flex items-center justify-center group-hover:bg-beast-red group-hover:border-beast-red transition-colors">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="white">
                <path d="M3 1.5v13l11-6.5z" />
              </svg>
            </span>
            <span className="text-xs uppercase tracking-widest font-medium">
              Watch Intro
            </span>
          </button>

          <h1 className="font-heading text-white text-4xl sm:text-5xl md:text-6xl leading-tight uppercase">
            Live it
            <br />
            Like a Rock!
          </h1>
          <p className="text-gray-300 mt-4 max-w-md text-sm sm:text-base">
            Push your limits, build real strength and become the best version
            of yourself with Beast.
          </p>
        </div>
      </div>

      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-10">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full transition-all ${
              i === 0 ? "w-6 bg-beast-red" : "w-1.5 bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
