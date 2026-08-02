const experience = [
  {
    role: "Front-End Developer",
    period: "2023 — Present",
    points: [
      "Built and shipped multiple React & TypeScript projects using Tailwind CSS with a component-driven architecture.",
      "Developed Lahazat Moments — a bilingual (Arabic/English) mental wellness platform with full RTL support, dark mode, and a semantic color token system.",
      "Implemented automatic SEO metadata generation and JSON-LD structured data for content-driven pages.",
    ],
  },
  {
    role: "SEO & Technical Auditor (Self-Directed)",
    period: "2025 — Present",
    points: [
      "Conducted full SEO audits across live production sites, identifying SPA crawlability gaps and canonical URL mismatches.",
      "Set up Google Search Console tracking and resolved indexing issues for deployed React apps.",
      "Applied Core Web Vitals optimization techniques (lazy loading, image compression, code splitting).",
    ],
  },
];

export default function Experience() {
  return (
    <section className="text-center mb-16 px-5" id="experience">
      <h2 className="text-[var(--accent)] text-2xl sm:text-3xl font-bold mb-5">
        Experience
      </h2>
      <div className="w-20 h-1 bg-[var(--accent)] mx-auto mb-8 rounded-full"></div>

      <div className="max-w-3xl mx-auto flex flex-col gap-6 text-left">
        {experience.map((e, i) => (
          <div
            key={i}
            className="bg-[var(--bg-card)] border-2 border-[var(--border-default)] rounded-xl p-5 sm:p-6 hover:border-[var(--accent)] hover:shadow-[0_0_20px_var(--accent)]/30 transition-all duration-300"
          >
            <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
              <h3 className="text-[var(--accent)] font-bold text-lg">
                {e.role}
              </h3>
              <span className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)] bg-[var(--bg-page)] px-3 py-1 rounded-full border border-[var(--border-default)]">
                {e.period}
              </span>
            </div>
            <ul className="text-[var(--text-secondary)] text-sm leading-relaxed space-y-2 list-disc list-inside marker:text-[var(--accent)]">
              {e.points.map((p, j) => (
                <li key={j}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
