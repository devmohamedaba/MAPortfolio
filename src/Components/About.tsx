import { FaCode, FaSearchengin, FaLanguage } from "react-icons/fa";

const stats = [
  { label: "Years Building on the Web", value: "2+" },
  { label: "Shipped Projects", value: "10+" },
  { label: "Bilingual (AR/EN) Projects", value: "3+" },
];

const highlights = [
  {
    icon: <FaCode className="text-2xl text-[var(--accent)]" />,
    text: "I build with React, TypeScript, and Tailwind CSS, focused on clean, maintainable component architecture.",
  },
  {
    icon: <FaSearchengin className="text-2xl text-[var(--accent)]" />,
    text: "Every project I ship is built SEO-first: structured data, proper metadata, and Core Web Vitals in mind from day one.",
  },
  {
    icon: <FaLanguage className="text-2xl text-[var(--accent)]" />,
    text: "I specialize in bilingual (Arabic/English) products with full RTL support — not an afterthought, but a core part of the architecture.",
  },
];

export default function About() {
  return (
    <section className="text-center mb-16 px-5" id="about">
      <h2 className="text-[var(--accent)] text-2xl sm:text-3xl font-bold mb-5">
        About Me
      </h2>
      <div className="w-20 h-1 bg-[var(--accent)] mx-auto mb-8 rounded-full"></div>

      <div className="max-w-3xl mx-auto text-left">
        <p className="text-[var(--text-secondary)] text-base sm:text-lg leading-relaxed mb-8">
          I'm Mohamed, a Front-End Developer who treats SEO and performance as
          part of the build, not something bolted on afterward. My most recent
          work, Lahazat Moments, is a bilingual mental wellness platform where I
          owned everything from the RTL layout system and dark mode architecture
          to the automatic SEO metadata generation — the same approach I bring
          to every project, big or small.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-[var(--bg-card)] border-2 border-[var(--border-default)] rounded-xl p-5 text-center hover:border-[var(--accent)] transition-all duration-300"
            >
              <p className="text-[var(--accent)] text-2xl font-bold mb-1">
                {s.value}
              </p>
              <p className="text-[var(--text-secondary)] text-xs sm:text-sm">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          {highlights.map((h, i) => (
            <div
              key={i}
              className="flex items-start gap-4 bg-[var(--bg-card)] border-2 border-[var(--border-default)] rounded-xl p-4"
            >
              <div className="shrink-0 mt-1">{h.icon}</div>
              <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed">
                {h.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
