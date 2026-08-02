import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { services } from "../data/servicesData";

export default function Services() {
  return (
    <section
      className="flex flex-col text-center pt-10 pb-10 mb-16"
      id="services"
    >
      <h2 className="text-center text-[var(--accent)] text-3xl font-bold mb-5">
        Services
      </h2>
      <div className="w-20 h-1 bg-[var(--accent)] mx-auto mt-0 mb-4 rounded-full"></div>
      <p className="text-[var(--text-secondary)] text-base sm:text-lg font-medium mb-10 max-w-2xl mx-auto px-4">
        Collaborate with brands and agencies to create impactful results.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 p-5 text-center w-full">
        {services.map((s) => (
          <Link
            to={`/services/${s.slug}`}
            key={s.slug}
            className="group bg-[var(--bg-card)] text-[var(--text-primary)] border-2 border-[var(--border-default)] rounded-xl p-10 text-left hover:scale-105 hover:shadow-[0_0_35px_var(--accent)] hover:border-[var(--accent)] transition-all duration-300 ease-in-out flex flex-col"
          >
            <span className={`text-2xl mb-3 ${s.iconColor}`}>{s.icon}</span>
            <h3 className="text-md font-bold mb-2">{s.title}</h3>
            <p className="text-sm text-[var(--text-secondary)] mb-4 flex-1">
              {s.shortDescription}
            </p>
            <span className="inline-flex items-center gap-2 text-xs font-bold text-[var(--accent)] opacity-80 group-hover:opacity-100 group-hover:gap-3 transition-all duration-300">
              Learn More <FaArrowRight className="text-[10px]" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
