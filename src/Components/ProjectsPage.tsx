import { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  FaLayerGroup,
  FaCode,
  FaSearchengin,
  FaArrowLeft,
} from "react-icons/fa";
import { projects, badgeStyle } from "../data/projectsData";

const categories = [
  { name: "All Projects", icon: <FaLayerGroup /> },
  { name: "Web Development", icon: <FaCode /> },
  { name: "SEO", icon: <FaSearchengin /> },
];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Projects");

  const filteredProjects =
    selectedCategory === "All Projects"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <Helmet>
        <title>Projects | Mohamed Abayazid</title>
        <meta
          name="description"
          content="A full collection of real-world web development and technical SEO projects by Mohamed Abayazid, built with React, TypeScript, and Tailwind CSS."
        />
        <link
          rel="canonical"
          href="https://mohamedabayazid.vercel.app/projects"
        />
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
                item: "https://mohamedabayazid.vercel.app/projects",
              },
            ],
          })}
        </script>
      </Helmet>

      <section className="max-w-6xl mx-auto text-center px-5">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[var(--accent)] text-sm font-semibold mb-8 hover:underline self-start"
        >
          <FaArrowLeft /> Back to Home
        </Link>

        <h1 className="text-center text-[var(--accent)] text-3xl sm:text-4xl font-bold mb-5">
          All Projects
        </h1>
        <p className="text-[var(--accent)] text-sm font-bold mb-5">
          A selection of real-world projects built with modern frontend tools
        </p>
        <div className="w-20 h-1 bg-[var(--accent)] mx-auto mb-6 rounded-full"></div>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => setSelectedCategory(category.name)}
              aria-pressed={selectedCategory === category.name}
              className={`flex items-center justify-center gap-2 font-bold border-2 rounded-xl px-4 py-2 transition-all duration-300 ${
                selectedCategory === category.name
                  ? "bg-[var(--accent)] border-[var(--accent)] text-white shadow-[0_0_11px_var(--accent)]"
                  : "bg-[var(--bg-card)] border-[var(--border-default)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              }`}
            >
              {category.icon}
              <span className="text-sm">{category.name}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((p) => (
            <div
              key={p.title}
              className="bg-[var(--bg-card)] border border-[var(--border-default)] rounded-xl p-5 text-left hover:scale-[1.02] hover:shadow-[0_0_30px_var(--accent)] transition-all duration-300"
            >
              {p.img ? (
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  width={400}
                  height={160}
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
              ) : (
                <div className="w-full h-40 bg-[var(--bg-page)] rounded-lg mb-4 flex items-center justify-center text-[var(--text-muted)] text-sm">
                  No Image Available
                </div>
              )}

              <h3 className="text-[20px] font-medium text-[var(--accent)] mb-2">
                {p.title}
              </h3>

              <p className="text-[15px] leading-7 text-[var(--text-secondary)] mb-4">
                {p.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {p.tools.map((tool, i) => (
                  <span
                    key={i}
                    className={`text-[13px] px-2 py-1 rounded-md border ${
                      badgeStyle[tool] ||
                      "bg-[var(--bg-page)] text-[var(--text-secondary)] border-[var(--border-default)]"
                    }`}
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <ul className="text-[13px] text-[var(--text-muted)] mb-4 space-y-1">
                {p.features.map((f, i) => (
                  <li key={i}>{"\u2022 " + f}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3">
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline no-underline text-sm"
                >
                  View Project
                </a>
                {p.caseStudyHref && (
                  <Link to={p.caseStudyHref} className="btn-outline">
                    Case Study
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
