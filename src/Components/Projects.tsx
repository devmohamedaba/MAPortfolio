import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { projects, badgeStyle } from "../data/projectsData";

const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

export default function Projects() {
  return (
    <section className="text-center mb-16" id="projects">
      <h2 className="text-center text-[var(--accent)] text-3xl font-bold mb-5">
        Featured Projects
      </h2>

      <p className="text-[var(--accent)] text-sm font-bold mb-5">
        A few highlights — see the full collection below
      </p>

      <div className="w-20 h-1 bg-[var(--accent)] mx-auto mb-8 rounded-full"></div>

      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-5 mb-8">
        {featuredProjects.map((p) => (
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

      <Link to="/projects" className="btn-primary no-underline">
        View All Projects <FaArrowRight className="text-xs" />
      </Link>
    </section>
  );
}
