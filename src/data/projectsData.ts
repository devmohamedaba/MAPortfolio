export interface ProjectItem {
  title: string;
  href: string;
  caseStudyHref?: string;
  img: string;
  description: string;
  tools: string[];
  features: string[];
  category: string;
  featured?: boolean;
}

export const projects: ProjectItem[] = [
  {
    title: "Home-Tech",
    href: "https://hometech25.netlify.app/",
    img: "projects/hometech.png",
    description:
      "Modern landing page for a tech brand focused on performance, clarity, and responsive UI across all devices.",
    tools: ["HTML", "CSS", "JavaScript"],
    features: [
      "Fully responsive layout",
      "Fast loading performance",
      "Clean UI structure",
    ],
    category: "Web Development",
  },
  {
    title: "To-Do-List App",
    href: "https://to-do-list-app24.netlify.app/",
    img: "projects/todoapp.png",
    description:
      "Task management app that helps users organize daily tasks with a simple and intuitive interface.",
    tools: ["React", "TypeScript", "Tailwind"],
    features: [
      "Add / delete tasks",
      "Local state management",
      "Responsive design",
    ],
    category: "Web Development",
  },
  {
    title: "Weather App",
    href: "https://weatherapptest24.netlify.app/",
    img: "projects/weatherapp.png",
    description:
      "Real-time weather application that provides accurate forecasts based on user location.",
    tools: ["JavaScript", "API", "CSS"],
    features: [
      "Live weather data",
      "City search support",
      "Clean UI with dynamic updates",
    ],
    category: "Web Development",
  },
  {
    title: "FalaFilo Gym",
    href: "https://devmohamedaba.github.io/FalaFilo-GYM/",
    img: "projects/falafilo.jpg",
    description:
      "Gym landing page designed to attract clients and present services in a modern and engaging layout.",
    tools: ["HTML", "CSS", "JavaScript"],
    features: [
      "Hero section with CTA",
      "Services showcase",
      "Mobile friendly design",
    ],
    category: "Web Development",
  },
  {
    title: "Lahazat Moments (لحظات نفسية)",
    href: "https://your-vercel-domain.vercel.app/",
    caseStudyHref: "/case-study/lahazat-moments",
    img: "projects/lahazat-moments.png",
    description:
      "A bilingual (Arabic/English) mental wellness platform with full RTL support, calming purple UI, dark mode, and an SEO-first article system.",
    tools: ["React", "Vite", "Tailwind", "TypeScript"],
    features: [
      "Full RTL Arabic + English i18n architecture",
      "Dark mode with semantic color token system",
      "Automatic SEO metadata & JSON-LD generation",
    ],
    category: "Web Development",
    featured: true,
  },
  {
    title: "Dashboard UI",
    href: "https://devmohamedaba.github.io/Mohamed-Dashboard/",
    img: "projects/dashboard.png",
    description:
      "Admin dashboard interface for managing data and analytics with structured UI components.",
    tools: ["HTML", "CSS", "JavaScript"],
    features: [
      "Dashboard layout",
      "Data visualization sections",
      "Sidebar navigation",
    ],
    category: "Web Development",
  },
  {
    title: "Hammer Tech",
    href: "https://devmohamedaba.github.io/Hammer-Tech/",
    img: "projects/Hammar Tech.jpg",
    description:
      "Technology company landing page with strong branding and product presentation sections.",
    tools: ["HTML", "CSS", "JavaScript"],
    features: [
      "Modern hero section",
      "Services presentation",
      "Responsive layout",
    ],
    category: "Web Development",
  },
  {
    title: "To-Do Classic",
    href: "https://devmohamedaba.github.io/To-Do-List/",
    img: "",
    description:
      "Classic task management app built with simple logic and clean interface for productivity.",
    tools: ["HTML", "CSS", "JavaScript"],
    features: ["Task add/remove system", "Simple UI", "Lightweight design"],
    category: "Web Development",
  },
  {
    title: "Lahazat Moments — SEO Optimization",
    href: "https://your-vercel-domain.vercel.app/",
    img: "projects/lahazat-seo.png",
    description:
      "Full technical SEO implementation for a bilingual mental wellness platform: structured data, meta automation, and crawlability fixes for a React SPA.",
    tools: ["SEO", "React", "JSON-LD"],
    features: [
      "JSON-LD structured data (Person & Article schema)",
      "Automatic per-article SEO meta generation with react-helmet-async",
      "Bilingual hreflang setup for Arabic/English content",
    ],
    category: "SEO",
    featured: true,
  },
  {
    title: "Portfolio SEO Audit",
    href: "https://mohamedabayazid.vercel.app/",
    img: "projects/portfolio-seo.png",
    description:
      "Comprehensive SEO audit of a React SPA portfolio, identifying crawlability limitations and proposing prerendering and metadata fixes.",
    tools: ["SEO", "Lighthouse", "Search Console"],
    features: [
      "Identified SPA crawlability & indexing gaps",
      "Sitemap.xml and robots.txt implementation",
      "Core Web Vitals performance recommendations",
    ],
    category: "SEO",
  },
  {
    title: "HomeWithEsraa — Canonical Fix Audit",
    href: "https://homewithesraa.vercel.app/",
    img: "projects/homewithesraa-seo.png",
    description:
      "Technical SEO audit uncovering a critical canonical URL mismatch pointing to an incorrect domain, with a full remediation plan.",
    tools: ["SEO", "Technical Audit"],
    features: [
      "Diagnosed critical canonical tag misconfiguration",
      "Google Search Console setup and verification",
      "On-page metadata and indexing improvements",
    ],
    category: "SEO",
    featured: true,
  },
  {
    title: "Keyword & Competitor Research",
    href: "#",
    img: "projects/keyword-research.png",
    description:
      "Ongoing keyword research and competitor analysis using SEMrush and Ahrefs to guide content strategy for client and personal projects.",
    tools: ["SEO", "SEMrush", "Ahrefs"],
    features: [
      "Keyword gap analysis vs. competitors",
      "Search intent mapping for content planning",
      "Backlink profile monitoring",
    ],
    category: "SEO",
  },
];

export const badgeStyle: Record<string, string> = {
  React: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  TypeScript: "bg-indigo-500/10 text-indigo-400 border-indigo-500/30",
  Tailwind: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  JavaScript: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
  HTML: "bg-orange-500/10 text-orange-400 border-orange-500/30",
  CSS: "bg-pink-500/10 text-pink-400 border-pink-500/30",
  API: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
  Vite: "bg-purple-500/10 text-purple-400 border-purple-500/30",
  SEO: "bg-green-500/10 text-green-400 border-green-500/30",
  Lighthouse: "bg-orange-400/10 text-orange-300 border-orange-400/30",
  "Search Console": "bg-blue-400/10 text-blue-300 border-blue-400/30",
  "Technical Audit": "bg-red-500/10 text-red-400 border-red-500/30",
  SEMrush: "bg-orange-500/10 text-orange-400 border-orange-500/30",
  Ahrefs: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  "JSON-LD": "bg-gray-500/10 text-gray-300 border-gray-500/30",
};
