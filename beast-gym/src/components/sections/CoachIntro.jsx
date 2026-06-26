import SectionHeading from "../ui/SectionHeading";
import SkillBar from "../ui/SkillBar";

const SKILLS = [
  { label: "Body Building", percent: 90 },
  { label: "Cardio", percent: 75 },
  { label: "Weight Training", percent: 85 },
];

export default function CoachIntro() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 md:px-8 text-center mb-12">
        <SectionHeading eyebrow="Introduction" title="About the Coach" />
        <p className="text-beast-gray text-sm leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
          facilisi morbi tempus iaculis urna id volutpat lacus laoreet non
          curabitur gravida arcu ac tortor dignissim convallis aenean.
        </p>
      </div>

      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <h3 className="font-heading uppercase text-xl text-center mb-8">
          Skills
        </h3>
        {SKILLS.map((s) => (
          <SkillBar key={s.label} {...s} />
        ))}
      </div>
    </section>
  );
}
