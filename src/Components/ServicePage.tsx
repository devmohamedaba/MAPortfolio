import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FaArrowLeft, FaCheckCircle } from "react-icons/fa";
import { services } from "../data/servicesData";

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/" replace />;
  }

  const pageUrl = `https://mohamedabayazid.vercel.app/services/${service.slug}`;

  return (
    <div className="pt-24 pb-16 min-h-screen px-5">
      <Helmet>
        <title>{service.title} | Mohamed Abayazid</title>
        <meta name="description" content={service.shortDescription} />
        <link rel="canonical" href={pageUrl} />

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
                name: "Services",
                item: "https://mohamedabayazid.vercel.app/#services",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: service.title,
                item: pageUrl,
              },
            ],
          })}
        </script>

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: service.title,
            description: service.shortDescription,
            provider: {
              "@type": "Person",
              name: "Mohamed Abayazid",
              url: "https://mohamedabayazid.vercel.app/",
            },
            url: pageUrl,
          })}
        </script>
      </Helmet>

      <div className="max-w-3xl mx-auto text-left">
        <Link
          to="/#services"
          className="inline-flex items-center gap-2 text-[var(--accent)] text-sm font-semibold mb-8 hover:underline"
        >
          <FaArrowLeft /> Back to Services
        </Link>

        <div className={`text-4xl mb-4 ${service.iconColor}`}>
          {service.icon}
        </div>

        <h1 className="text-[var(--accent)] text-3xl sm:text-4xl font-bold mb-3">
          {service.title}
        </h1>
        <p className="text-[var(--text-secondary)] text-base sm:text-lg mb-8">
          {service.shortDescription}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
          {service.highlights.map((h) => (
            <div
              key={h}
              className="flex items-center gap-2 bg-[var(--bg-card)] border border-[var(--border-default)] rounded-lg px-3 py-2"
            >
              <FaCheckCircle className="text-[var(--accent)] text-xs shrink-0" />
              <span className="text-xs font-semibold text-[var(--text-primary)]">
                {h}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-5 text-[var(--text-secondary)] leading-relaxed mb-10">
          {service.longContent.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <a href="/#contact" className="btn-primary no-underline">
          Start a Project
        </a>
      </div>
    </div>
  );
}
