import { useState } from "react";
import {
  FaTools,
  FaPaintBrush,
  FaCode,
  FaMagic,
  FaLayerGroup,
  FaHtml5,
  FaCss3Alt,
  FaSass,
  FaJsSquare,
  FaReact,
  FaBootstrap,
  FaGithub,
  FaSearchengin,
  FaSpider,
  FaTachometerAlt,
  FaBolt,
  FaChartLine,
} from "react-icons/fa";

import {
  SiTypescript,
  SiTailwindcss,
  SiVite,
  SiFramer,
  SiGreensock,
  SiNextdotjs,
  SiGoogleanalytics,
  SiSemrush,
} from "react-icons/si";

const categories = [
  { name: "All Skills", icon: <FaLayerGroup /> },
  { name: "Styling", icon: <FaPaintBrush /> },
  { name: "Frameworks", icon: <FaCode /> },
  { name: "Tools", icon: <FaTools /> },
  { name: "Animation", icon: <FaMagic /> },
  { name: "SEO", icon: <FaSearchengin /> },
];

const skills = [
  {
    name: "HTML",
    icon: <FaHtml5 className="text-orange-500 text-4xl animate-pulse" />,
    title: "HTML",
    category: "Styling",
  },
  {
    name: "CSS",
    icon: <FaCss3Alt className="text-blue-500 text-4xl animate-pulse" />,
    title: "CSS3",
    category: "Styling",
  },
  {
    name: "Sass",
    icon: <FaSass className="text-pink-500 text-4xl animate-pulse" />,
    title: "SASS",
    category: "Styling",
  },
  {
    name: "JavaScript",
    icon: <FaJsSquare className="text-yellow-500 text-4xl animate-pulse" />,
    title: "JavaScript",
    category: "Frameworks",
  },
  {
    name: "Typescript",
    icon: <SiTypescript className="text-blue-600 text-3xl animate-pulse" />,
    title: "TypeScript",
    category: "Frameworks",
  },
  {
    name: "React",
    icon: <FaReact className="text-cyan-500 text-4xl animate-spin-medium" />,
    title: "React",
    category: "Frameworks",
  },
  {
    name: "Bootstrap",
    icon: <FaBootstrap className="text-purple-600 text-4xl animate-pulse" />,
    title: "Bootstrap",
    category: "Styling",
  },
  {
    name: "Tailwind",
    icon: <SiTailwindcss className="text-cyan-500 text-4xl animate-pulse" />,
    title: "Tailwind CSS",
    category: "Styling",
  },
  {
    name: "Vite",
    icon: <SiVite className="text-yellow-600 text-4xl animate-pulse" />,
    title: "Vite",
    category: "Tools",
  },
  {
    name: "Next",
    icon: <SiNextdotjs className="text-white text-4xl animate-pulse" />,
    title: "Next",
    category: "Frameworks",
  },
  {
    name: "GitHub",
    icon: <FaGithub className="text-white text-4xl animate-pulse" />,
    title: "GitHub",
    category: "Tools",
  },
  {
    name: "Framer Motion",
    icon: <SiFramer className="text-pink-500 text-4xl animate-pulse" />,
    title: "Framer Motion",
    category: "Animation",
  },
  {
    name: "GSAP",
    icon: <SiGreensock className="text-green-600 text-4xl animate-pulse" />,
    title: "GSAP",
    category: "Animation",
  },
  {
    name: "Search Console",
    icon: <FaSearchengin className="text-4xl text-[#4285F4] animate-pulse" />,
    title: "Google Search Console",
    category: "SEO",
  },
  {
    name: "Analytics",
    icon: (
      <SiGoogleanalytics className="text-4xl text-[#E37400] animate-pulse" />
    ),
    title: "Google Analytics",
    category: "SEO",
  },
  {
    name: "SEMrush",
    icon: <SiSemrush className="text-4xl text-[#FF642D] animate-pulse" />,
    title: "SEMrush",
    category: "SEO",
  },

  {
    name: "Screaming Frog",
    icon: <FaSpider className="text-4xl text-green-500 animate-pulse" />,
    title: "Screaming Frog",
    category: "SEO",
  },
  {
    name: "PageSpeed",
    icon: (
      <FaTachometerAlt className="text-4xl text-purple-400 animate-pulse" />
    ),
    title: "PageSpeed Insights",
    category: "SEO",
  },
  {
    name: "GTmetrix",
    icon: <FaBolt className="text-4xl text-yellow-400 animate-pulse" />,
    title: "GTmetrix",
    category: "SEO",
  },
  {
    name: "Lighthouse",
    icon: <FaChartLine className="text-4xl text-cyan-400 animate-pulse" />,
    title: "Lighthouse Audits",
    category: "SEO",
  },
];

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("All Skills");

  const filteredSkills =
    selectedCategory === "All Skills"
      ? skills
      : skills.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      className="flex justify-center items-center flex-col w-full mb-16 p-5"
      id="skills"
    >
      <h2 className="text-center text-[var(--accent)] text-3xl font-bold mb-5">
        My Skills
      </h2>
      <div className="w-20 h-1 bg-[var(--accent)] mx-auto mt-0 mb-6 rounded-full"></div>

      <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-5">
        {categories.map((category) => (
          <button
            key={category.name}
            onClick={() => setSelectedCategory(category.name)}
            aria-pressed={selectedCategory === category.name}
            className={`flex items-center justify-center gap-2 font-bold border-2 rounded-xl p-2 transition-all duration-300 ${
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

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-4 w-full justify-center items-center">
        {filteredSkills.map((skill) => (
          <div
            key={skill.name}
            className="bg-[var(--bg-card)] rounded-md shadow-md w-[100px] h-[90px] flex flex-col items-center justify-center"
          >
            {skill.icon}
            <p className="text-sm mt-3 font-bold text-[var(--accent)] text-center px-1">
              {skill.title}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
