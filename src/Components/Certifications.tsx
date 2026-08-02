import { ReactNode } from "react";
import { FaGraduationCap, FaLinkedin, FaExternalLinkAlt } from "react-icons/fa";
import { SiUdemy } from "react-icons/si";

interface Credential {
  title: string;
  issuer: string;
  issuerIcon: ReactNode;
  date: string;
  href?: string;
  skills: string[];
  accent: string;
}

const seoCredentials: Credential[] = [
  {
    title: "Introduction to Google SEO — Specialization (3 courses)",
    issuer: "University of California, Davis · Coursera",
    issuerIcon: <FaGraduationCap />,
    date: "Issued Jun 2026",
    href: "https://www.coursera.org/account/accomplishments/verify/CBYWDRHUP1F1",
    skills: [
      "Core Web Vitals",
      "EEAT",
      "Rich Results",
      "User Personas",
      "Web Analytics",
    ],
    accent: "text-blue-400 border-blue-500/30 bg-blue-500/10",
  },
  {
    title: "Technical SEO",
    issuer: "LinkedIn Learning",
    issuerIcon: <FaLinkedin />,
    date: "Issued Feb 2025",
    href: "https://www.linkedin.com/in/mohamed-abayazid-730b91357/",
    skills: [
      "Crawling & Indexing",
      "Schema Markup",
      "Site Speed",
      "SEO Audits",
    ],
    accent: "text-[#0A66C2] border-[#0A66C2]/30 bg-[#0A66C2]/10",
  },
  {
    title: "SEO Foundations",
    issuer: "NASBA · LinkedIn Learning",
    issuerIcon: <FaLinkedin />,
    date: "Issued Feb 2026",
    href: "https://www.linkedin.com/in/mohamed-abayazid-730b91357/",
    skills: [
      "Keyword Research",
      "Link Building",
      "Local & Mobile SEO",
      "Content Optimization",
    ],
    accent: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
  },
];

const aiCredentials: Credential[] = [
  {
    title: "AI For Startups",
    issuer: "Udemy",
    issuerIcon: <SiUdemy />,
    date: "Issued Jun 2025",
    href: "https://www.udemy.com/certificate/UC-a67da7f8-6b1b-4010-9a0c-b1f15537493c/",
    skills: ["AI-Driven Marketing", "Keyword Analysis", "AI Content Tools"],
    accent: "text-purple-400 border-purple-500/30 bg-purple-500/10",
  },
  {
    title: "AI Automation Kickstart",
    issuer: "Udemy",
    issuerIcon: <SiUdemy />,
    date: "Issued Jul 2025",
    href: "https://www.udemy.com/certificate/UC-d3e6b0c8-2ade-4e30-801e-e4e3be53abc6/",
    skills: ["Workflow Automation", "Zapier", "Make (Integromat)"],
    accent: "text-amber-400 border-amber-500/30 bg-amber-500/10",
  },
];

function CredentialCard({ c }: { c: Credential }) {
  return (
    <div className="bg-[var(--bg-card)] border-2 border-[var(--border-default)] rounded-xl p-5 text-left hover:border-[var(--accent)] hover:shadow-[0_0_20px_var(--accent)]/20 transition-all duration-300 flex flex-col h-full">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 text-[var(--text-secondary)] text-sm">
          <span className="text-lg">{c.issuerIcon}</span>
          {c.issuer}
        </div>
        <span className="text-xs text-[var(--text-muted)] whitespace-nowrap">
          {c.date}
        </span>
      </div>

      <h3 className="text-[var(--text-primary)] font-bold text-base mb-3 leading-snug">
        {c.title}
      </h3>

      <div className="flex flex-wrap gap-2 mb-4">
        {c.skills.map((s) => (
          <span
            key={s}
            className={`text-[11px] font-semibold px-2 py-1 rounded-full border ${c.accent}`}
          >
            {s}
          </span>
        ))}
      </div>

      {c.href && (
        <a
          href={c.href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline no-underline text-xs mt-auto self-start"
        >
          View Credential <FaExternalLinkAlt className="text-[10px]" />
        </a>
      )}
    </div>
  );
}

export default function Certifications() {
  return (
    <section
      className="max-w-6xl mx-auto text-center mb-16 px-5"
      id="certifications"
    >
      <h2 className="text-[var(--accent)] text-2xl sm:text-3xl font-bold mb-3">
        Certifications & Credentials
      </h2>
      <p className="text-[var(--text-secondary)] text-sm sm:text-base mb-8 max-w-xl mx-auto">
        Verified training in SEO and AI-driven marketing from Google, LinkedIn
        Learning, and Coursera.
      </p>
      <div className="w-20 h-1 bg-[var(--accent)] mx-auto mb-10 rounded-full"></div>

      <h3 className="text-[var(--text-primary)] font-bold text-lg mb-5 text-left">
        SEO & Web Performance
      </h3>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
        {seoCredentials.map((c) => (
          <CredentialCard key={c.title} c={c} />
        ))}
      </div>

      <h3 className="text-[var(--text-primary)] font-bold text-lg mb-5 text-left">
        AI & Marketing Automation
      </h3>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {aiCredentials.map((c) => (
          <CredentialCard key={c.title} c={c} />
        ))}
      </div>
    </section>
  );
}
