import SectionHeading from "../ui/SectionHeading";
import FacilityCard from "../ui/FacilityCard";

const FACILITIES = [
  {
    title: "Cardio Zone",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Exercise Studio",
    image:
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Weight Training",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Functional Zone",
    image:
      "https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=800&auto=format&fit=crop",
  },
];

export default function Facilities() {
  return (
    <section id="facilities" className="py-16 md:py-24 bg-beast-light">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading eyebrow="Facilities" title="A Place to Train" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {FACILITIES.map((f) => (
            <FacilityCard key={f.title} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}
