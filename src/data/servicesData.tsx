import { ReactNode } from "react";
import {
  FaLaptopCode,
  FaSwatchbook,
  FaSearchengin,
  FaRocket,
} from "react-icons/fa";

export interface ServiceItem {
  slug: string;
  title: string;
  icon: ReactNode;
  iconColor: string;
  shortDescription: string;
  longContent: string[];
  highlights: string[];
}

export const services: ServiceItem[] = [
  {
    slug: "web-development",
    title: "Custom Web Development",
    icon: <FaLaptopCode />,
    iconColor: "text-[var(--accent)]",
    shortDescription:
      "Build scalable, responsive websites tailored to your brand's goals and identity.",
    longContent: [
      "I build with React, TypeScript, and Tailwind CSS, structured around a component-driven architecture that stays maintainable as a project grows — not a pile of one-off pages patched together.",
      "Every site is built responsive-first and tested across real breakpoints, not just resized in a desktop browser. Performance budgets, code splitting, and lazy loading are part of the build from the first commit, not an afterthought bolted on before launch.",
    ],
    highlights: [
      "React & TypeScript",
      "Component-driven architecture",
      "Responsive by default",
      "Performance budgets from day one",
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    icon: <FaSwatchbook />,
    iconColor: "text-pink-400",
    shortDescription:
      "Create intuitive interfaces and seamless user experiences that boost engagement.",
    longContent: [
      "I design with a token-based system — a small set of reusable colors, spacing, and typography values that keep the entire interface consistent, and make dark/light theming and future rebrands simple instead of a full rebuild.",
      "Accessibility isn't a separate pass at the end: focus states, contrast ratios, and keyboard navigation are considered alongside the visual design, because an interface that only works for some users isn't actually finished.",
    ],
    highlights: [
      "Design token systems",
      "Dark & light mode",
      "Accessibility (WCAG)",
      "Mobile-first layouts",
    ],
  },
  {
    slug: "seo-optimization",
    title: "SEO Optimization",
    icon: <FaSearchengin />,
    iconColor: "text-green-400",
    shortDescription:
      "Improve your website's visibility and organic traffic through strategic SEO practices.",
    longContent: [
      "Technical SEO is treated as a build requirement, not an add-on: proper metadata, canonical tags, structured data (JSON-LD), and a crawlable architecture from the start — especially important for React single-page apps, which fight search engines by default if not handled deliberately.",
      "Beyond the technical layer, I focus on Core Web Vitals (since page experience is a ranking factor) and keyword strategy mapped to real search intent, not just traffic volume. The goal is visibility that converts, not just impressions.",
    ],
    highlights: [
      "Technical SEO audits",
      "JSON-LD structured data",
      "Core Web Vitals optimization",
      "Keyword & content strategy",
    ],
  },
  {
    slug: "deployment-hosting",
    title: "Deployment & Hosting",
    icon: <FaRocket />,
    iconColor: "text-yellow-400",
    shortDescription:
      "Launch your project with reliable hosting and continuous integration workflows.",
    longContent: [
      "Projects are deployed on Vercel or Netlify with CI/CD pipelines set up so every push to the main branch ships automatically — no manual upload steps, no forgotten deployment checklist.",
      "Launch includes the SEO groundwork that's easy to skip under deadline pressure: a generated sitemap.xml, robots.txt, and search engine verification, plus monitoring set up so issues surface early instead of months after launch.",
    ],
    highlights: [
      "CI/CD pipelines",
      "Vercel / Netlify deployment",
      "Automated sitemap generation",
      "Post-launch monitoring",
    ],
  },
];
