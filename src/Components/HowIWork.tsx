import {
  FaSearch,
  FaClipboardCheck,
  FaChessKnight,
  FaLaptopCode,
  FaChartLine,
} from "react-icons/fa";

const steps = [
  {
    number: "01",
    icon: <FaSearch />,
    title: "Discover",
    description:
      "I start by understanding the goal — who the site is for, what it needs to rank for, and what success actually looks like before writing a single line of code.",
    color: "text-blue-400 border-blue-500/30",
  },
  {
    number: "02",
    icon: <FaClipboardCheck />,
    title: "Audit",
    description:
      "A full technical pass: crawlability, canonical tags, Core Web Vitals, structured data gaps, and anything blocking search engines from understanding the site.",
    color: "text-emerald-400 border-emerald-500/30",
  },
  {
    number: "03",
    icon: <FaChessKnight />,
    title: "Strategy",
    description:
      "Keyword research and information architecture mapped to real search intent — not just traffic volume, but the right traffic for the goal.",
    color: "text-amber-400 border-amber-500/30",
  },
  {
    number: "04",
    icon: <FaLaptopCode />,
    title: "Build & Optimize",
    description:
      "React, TypeScript, and Tailwind CSS, built SEO-first: semantic markup, JSON-LD, image optimization, and performance budgets from the first commit.",
    color: "text-purple-400 border-purple-500/30",
  },
  {
    number: "05",
    icon: <FaChartLine />,
    title: "Monitor & Iterate",
    description:
      "Search Console and analytics tracked post-launch — SEO isn't a one-time task, it's a feedback loop I keep refining after the site goes live.",
    color: "text-pink-400 border-pink-500/30",
  },
];

export default function HowIWork() {
  return (
    <section
      className="max-w-6xl mx-auto text-center mb-16 px-5"
      id="how-i-work"
    >
      <h2 className="text-[var(--accent)] text-2xl sm:text-3xl font-bold mb-3">
        How I Work
      </h2>
      <p className="text-[var(--text-secondary)] text-sm sm:text-base mb-10 max-w-xl mx-auto">
        A repeatable process for every project — from first audit to post-launch
        monitoring.
      </p>
      <div className="w-20 h-1 bg-[var(--accent)] mx-auto mb-12 rounded-full"></div>

      <div className="relative">
        {/* Connecting line (desktop only) */}
        <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-[2px] bg-[var(--border-default)]" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4 relative">
          {steps.map((step) => (
            <div
              key={step.number}
              className="flex flex-col items-center text-center"
            >
              <div
                className={`relative z-10 w-20 h-20 rounded-full bg-[var(--bg-card)] border-2 ${step.color} flex items-center justify-center text-2xl mb-4`}
              >
                {step.icon}
                <span className="absolute -top-2 -right-2 text-[10px] font-bold bg-[var(--accent)] text-white w-6 h-6 rounded-full flex items-center justify-center">
                  {step.number}
                </span>
              </div>
              <h3 className="text-[var(--text-primary)] font-bold text-base mb-2">
                {step.title}
              </h3>
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed px-2">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
