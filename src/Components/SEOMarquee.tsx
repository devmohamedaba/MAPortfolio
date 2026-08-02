import {
  FaSearch,
  FaChartLine,
  FaKey,
  FaSlidersH,
  FaLink,
  FaFileAlt,
  FaShareAlt,
  FaCogs,
  FaMapMarkerAlt,
  FaFeatherAlt,
  FaMobileAlt,
  FaTachometerAlt,
  FaChartBar,
} from "react-icons/fa";

const items = [
  { label: "Search", icon: <FaSearch />, color: "text-blue-400" },
  { label: "Ranking", icon: <FaChartLine />, color: "text-emerald-400" },
  { label: "Keywords", icon: <FaKey />, color: "text-amber-400" },
  { label: "Optimization", icon: <FaSlidersH />, color: "text-purple-400" },
  { label: "Backlinks", icon: <FaLink />, color: "text-pink-400" },
  { label: "On-Page SEO", icon: <FaFileAlt />, color: "text-cyan-400" },
  { label: "Off-Page SEO", icon: <FaShareAlt />, color: "text-orange-400" },
  { label: "Technical SEO", icon: <FaCogs />, color: "text-red-400" },
  { label: "Local SEO", icon: <FaMapMarkerAlt />, color: "text-lime-400" },
  { label: "Content SEO", icon: <FaFeatherAlt />, color: "text-sky-400" },
  { label: "Mobile SEO", icon: <FaMobileAlt />, color: "text-indigo-400" },
  { label: "Site Speed", icon: <FaTachometerAlt />, color: "text-fuchsia-400" },
  { label: "Analytics", icon: <FaChartBar />, color: "text-teal-400" },
];

function MarqueeGroup({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div
      className="flex items-center shrink-0"
      aria-hidden={ariaHidden || undefined}
    >
      {items.map((item, i) => (
        <div key={i} className="flex items-center">
          <div className="flex flex-col items-center gap-2 px-6 sm:px-10">
            <span className={`text-xl sm:text-2xl ${item.color}`}>
              {item.icon}
            </span>
            <span className="text-sm sm:text-base font-bold tracking-wide text-[var(--text-primary)] whitespace-nowrap">
              {item.label}
            </span>
          </div>
          <span
            className="w-1.5 h-1.5 rounded-full bg-[var(--border-default)]"
            aria-hidden="true"
          />
        </div>
      ))}
    </div>
  );
}

export default function SEOMarquee() {
  return (
    <div
      className="relative w-full overflow-hidden bg-[var(--bg-card)] border-y border-[var(--border-default)] py-6 mb-16"
      role="group"
      aria-label="SEO areas of expertise: Search, Ranking, Keywords, Optimization, Backlinks, On-Page SEO, Off-Page SEO, Technical SEO, Local SEO, Content SEO, Mobile SEO, Site Speed, Analytics"
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10"
        style={{
          background: "linear-gradient(to right, var(--bg-card), transparent)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10"
        style={{
          background: "linear-gradient(to left, var(--bg-card), transparent)",
        }}
      />

      <div className="marquee-track flex w-max">
        <MarqueeGroup />
        <MarqueeGroup ariaHidden />
      </div>
    </div>
  );
}
