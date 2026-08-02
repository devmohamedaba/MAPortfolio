import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FaArrowLeft, FaExternalLinkAlt } from "react-icons/fa";

const techStack = [
  "React",
  "Vite",
  "TypeScript",
  "Tailwind CSS",
  "react-helmet-async",
];

export default function CaseStudyLahazat() {
  return (
    <div className="pt-24 pb-16 min-h-screen px-5">
      <Helmet>
        <title>Lahazat Moments Case Study | Mohamed Abayazid</title>
        <meta
          name="description"
          content="How I built Lahazat Moments, a bilingual (Arabic/English) mental wellness platform with full RTL support and an SEO-first architecture."
        />
        <link
          rel="canonical"
          href="https://mohamedabayazid.vercel.app/case-study/lahazat-moments"
        />

        {/* Breadcrumb structured data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://mohamedabayazid.vercel.app/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Projects",
                item: "https://mohamedabayazid.vercel.app/#projects",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Lahazat Moments Case Study",
                item: "https://mohamedabayazid.vercel.app/case-study/lahazat-moments",
              },
            ],
          })}
        </script>

        {/* CreativeWork / SoftwareApplication structured data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: "Lahazat Moments (لحظات نفسية)",
            description:
              "A bilingual (Arabic/English) mental wellness platform with full RTL support, calming purple UI, dark mode, and an SEO-first article system.",
            creator: {
              "@type": "Person",
              name: "Mohamed Abayazid",
              url: "https://mohamedabayazid.vercel.app/",
            },
            inLanguage: ["ar", "en"],
            keywords: [
              "React",
              "Vite",
              "TypeScript",
              "Tailwind CSS",
              "RTL",
              "Bilingual",
              "SEO",
            ],
            url: "https://mohamedabayazid.vercel.app/case-study/lahazat-moments",
          })}
        </script>
      </Helmet>

      <div className="max-w-3xl mx-auto text-left">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[var(--accent)] text-sm font-semibold mb-8 hover:underline"
        >
          <FaArrowLeft /> Back to Projects
        </Link>

        <h1 className="text-[var(--accent)] text-3xl sm:text-4xl font-bold mb-3">
          Lahazat Moments (لحظات نفسية)
        </h1>
        <p className="text-[var(--text-secondary)] text-base sm:text-lg mb-8">
          A bilingual mental wellness platform built RTL-first, with SEO
          architecture designed in from day one — not bolted on afterward.
        </p>

        <div className="flex flex-wrap gap-2 mb-10">
          {techStack.map((t) => (
            <span
              key={t}
              className="text-xs font-semibold px-3 py-1 rounded-full border border-[var(--border-default)] text-[var(--text-secondary)] bg-[var(--bg-card)]"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-col gap-8">
          <section>
            <h2 className="text-[var(--accent)] text-xl font-bold mb-2">
              The Problem
            </h2>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              Most Arabic mental wellness sites are English-first products with
              Arabic bolted on as an afterthought — broken RTL layouts,
              mistranslated UI, and no real SEO strategy for Arabic search
              intent. The goal was a platform that felt native in both languages
              from the first line of CSS, not a translated afterthought.
            </p>
          </section>

          <section>
            <h2 className="text-[var(--accent)] text-xl font-bold mb-2">
              The Approach
            </h2>
            <ul className="text-[var(--text-secondary)] leading-relaxed list-disc list-inside space-y-2">
              <li>
                Designed the i18n architecture first, before any UI — every
                component built to flip direction (LTR/RTL) cleanly rather than
                patched in later.
              </li>
              <li>
                Built a semantic color token system supporting both a calming
                purple palette and a full dark mode, switched via CSS variables
                rather than duplicated Tailwind classes.
              </li>
              <li>
                Treated SEO as a build requirement: per-article structured data
                (JSON-LD), automatic meta generation, and a documented flag for
                SPA/social-crawler limitations from the start.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-[var(--accent)] text-xl font-bold mb-2">
              The Solution
            </h2>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              A React + Vite application with a fully bilingual content system,
              an article management layer with automatic SEO metadata
              generation, and a dark mode that respects the same token system
              used across the entire UI. Typography was chosen specifically for
              Arabic legibility (Cairo, Tajawal, IBM Plex Sans Arabic) rather
              than defaulting to a Latin-first font stack.
            </p>
          </section>

          <section>
            <h2 className="text-[var(--accent)] text-xl font-bold mb-2">
              The Result
            </h2>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              A production-ready bilingual platform deployed on Vercel, with a
              clean path to full indexing once the permanent domain and noindex
              flag are lifted. The i18n and token architecture built for this
              project now serves as the reusable foundation for future bilingual
              client work.
            </p>
          </section>
        </div>

        <a
          href="https://your-vercel-domain.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary no-underline mt-10 inline-flex"
        >
          Visit Live Site <FaExternalLinkAlt className="text-xs" />
        </a>
      </div>
    </div>
  );
}
