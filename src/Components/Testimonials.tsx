import { FaQuoteLeft } from "react-icons/fa";

/**
 * ⚠️ PLACEHOLDER CONTENT — READ BEFORE PUBLISHING
 * ------------------------------------------------
 * The entries below are template placeholders, NOT real client quotes.
 * Publishing fabricated testimonials attributed to fictional clients is
 * misleading to site visitors. Replace every field marked "[...]" with
 * a genuine quote, name, and role from an actual client or collaborator
 * before this section goes live. If you don't have testimonials yet,
 * remove this section from App.tsx entirely rather than publish
 * placeholder text as if it were real feedback.
 */
const testimonials = [
  {
    quote:
      "[Add a real client quote here — what problem did the project solve for them, and what was the outcome?]",
    name: "[Client Name]",
    role: "[Their Role, Company Name]",
  },
  {
    quote:
      "[Add a second real testimonial — specific results are more convincing than general praise.]",
    name: "[Client Name]",
    role: "[Their Role, Company Name]",
  },
  {
    quote:
      "[Add a third real testimonial from a colleague, collaborator, or client.]",
    name: "[Client Name]",
    role: "[Their Role, Company Name]",
  },
];

export default function Testimonials() {
  return (
    <section
      className="max-w-6xl mx-auto text-center mb-16 px-5"
      id="testimonials"
    >
      <h2 className="text-[var(--accent)] text-2xl sm:text-3xl font-bold mb-3">
        What Clients Say
      </h2>
      <p className="text-[var(--text-secondary)] text-sm sm:text-base mb-10 max-w-xl mx-auto">
        Feedback from people I've worked with.
      </p>
      <div className="w-20 h-1 bg-[var(--accent)] mx-auto mb-10 rounded-full"></div>

      <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="flex flex-col bg-[var(--bg-card)] border-2 border-[var(--border-default)] rounded-xl p-6 text-left hover:border-[var(--accent)] transition-all duration-300"
          >
            <FaQuoteLeft className="text-[var(--accent)] text-2xl mb-4 opacity-70" />
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-6 flex-1 italic">
              {t.quote}
            </p>
            <div className="flex items-center gap-3 pt-4 border-t border-[var(--border-default)]">
              <div className="w-10 h-10 rounded-full bg-[var(--accent)]/15 border border-[var(--accent)]/30 flex items-center justify-center text-[var(--accent)] font-bold text-sm">
                {t.name === "[Client Name]" ? "?" : t.name.charAt(0)}
              </div>
              <div>
                <p className="text-[var(--text-primary)] font-bold text-sm">
                  {t.name}
                </p>
                <p className="text-[var(--text-muted)] text-xs">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
