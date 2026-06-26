export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-beast-red font-semibold uppercase tracking-widest text-xs mb-2">
            About Us
          </p>
          <h2 className="font-heading uppercase text-3xl md:text-4xl font-bold mb-6">
            We Build Strength,
            <br /> Not Just Bodies
          </h2>
          <p className="text-beast-gray text-sm leading-relaxed mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
            facilisi morbi tempus iaculis urna id volutpat lacus laoreet non
            curabitur gravida arcu ac tortor dignissim convallis aenean et
            tortor at risus.
          </p>
          <p className="text-beast-gray text-sm leading-relaxed">
            Viverra adipiscing at in tellus integer feugiat scelerisque varius
            morbi enim nunc faucibus a pellentesque sit amet porttitor eget
            dolor morbi rhoncus.
          </p>
        </div>

        <div className="relative flex justify-center">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-beast-red/90 -z-0" />
          <img
            src="https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1000&auto=format&fit=crop"
            alt="Athlete"
            className="relative z-10 w-64 sm:w-80 h-80 sm:h-96 object-cover"
          />
        </div>
      </div>
    </section>
  );
}
