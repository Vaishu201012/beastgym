export default function Footer() {
  return (
    <footer className="bg-beast-black border-t border-white/10 py-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <span className="font-heading text-white text-lg uppercase">
          Beast
        </span>
        <p className="text-gray-400 text-xs text-center">
          © {new Date().getFullYear()} Beast Gym. All rights reserved.
        </p>
        <a
          href="#home"
          className="text-gray-400 text-xs uppercase tracking-wide hover:text-beast-red"
        >
          Back to top
        </a>
      </div>
    </footer>
  );
}
