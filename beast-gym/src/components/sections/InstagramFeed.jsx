const IMAGES = [
  "photo-1571388208497-71bedc66e932",
  "photo-1517836357463-d25dfeac3438",
  "photo-1534438327276-14e5300c3a48",
  "photo-1599058917212-d750089bc07e",
  "photo-1540497077202-7c8a3999166f",
  "photo-1583454110551-21f2fa2afe61",
  "photo-1518611012118-696072aa579a",
  "photo-1571019613454-1cb2f99b2d8b",
];

export default function InstagramFeed() {
  return (
    <section id="contact" className="relative bg-beast-black py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center mb-8">
        <p className="text-beast-red text-xs uppercase tracking-widest mb-2">
          Instagram
        </p>
        <h2 className="font-heading text-white uppercase text-2xl md:text-3xl">
          Follow Our Story
        </h2>
      </div>
      <div className="grid grid-cols-4 md:grid-cols-8">
        {IMAGES.map((id, i) => (
          <img
            key={i}
            src={`https://images.unsplash.com/${id}?q=80&w=300&auto=format&fit=crop`}
            alt="Instagram post"
            className="w-full h-24 sm:h-32 object-cover hover:opacity-80 transition-opacity"
          />
        ))}
      </div>
    </section>
  );
}
