import Header from "../layout/Header";

export default function CoachProfile() {
  return (
    <section className="relative bg-beast-black min-h-[480px] overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1600&auto=format&fit=crop"
        alt="Coach"
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-beast-black via-beast-black/60 to-transparent" />
      <Header />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-32 pb-10 flex flex-col sm:flex-row gap-6 sm:items-end">
        <img
          src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=400&auto=format&fit=crop"
          alt="John Snow"
          className="w-32 h-32 sm:w-40 sm:h-40 object-cover border-2 border-beast-red"
        />
        <div>
          <h1 className="font-heading text-white text-3xl sm:text-4xl uppercase">
            John Snow
          </h1>
          <p className="text-beast-red text-xs uppercase tracking-widest mb-3">
            Head Coach
          </p>
          <ul className="text-gray-300 text-xs space-y-1">
            <li>Age: 34</li>
            <li>Experience: 8 yrs</li>
            <li>Email: john@beastgym.com</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
