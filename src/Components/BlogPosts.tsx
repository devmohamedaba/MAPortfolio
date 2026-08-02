import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { FaClock, FaCalendarAlt } from "react-icons/fa";

interface WpPost {
  id: number;
  link: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  date: string;
  _embedded?: {
    ["wp:featuredmedia"]?: { source_url: string }[];
  };
}

interface Post {
  id: string;
  title: string;
  excerpt: string;
  link: string;
  date: string;
  readTime: string;
  category: string;
  image?: string;
  external: boolean;
}

const categoryStyle: Record<string, string> = {
  React: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  SEO: "bg-green-500/10 text-green-400 border-green-500/30",
  Performance: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  Accessibility: "bg-purple-500/10 text-purple-400 border-purple-500/30",
  "i18n & RTL": "bg-pink-500/10 text-pink-400 border-pink-500/30",
  Design: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
};

// Curated fallback articles — always shown so the page is never empty,
// and topped up with live WordPress posts when available.
const staticPosts: Post[] = [
  {
    id: "static-1",
    title:
      "Building a Bilingual RTL-First React App: Lessons from Lahazat Moments",
    excerpt:
      "How I structured the i18n architecture before writing a single line of UI, and why designing for RTL first — not patching it in later — saves weeks of rework.",
    link: "https://mohamedabayazid.wordpress.com/",
    date: "2026-06-14",
    readTime: "7 min read",
    category: "i18n & RTL",
    external: true,
  },
  {
    id: "static-2",
    title: "Technical SEO for React SPAs: What Actually Works",
    excerpt:
      "Client-side rendering fights search engines by default. Here's the practical checklist I run on every React project — from meta tags to crawlability fixes.",
    link: "https://mohamedabayazid.wordpress.com/",
    date: "2026-05-22",
    readTime: "9 min read",
    category: "SEO",
    external: true,
  },
  {
    id: "static-3",
    title: "A Practical Guide to Core Web Vitals for React Developers",
    excerpt:
      "LCP, CLS, and INP explained without the jargon — plus the exact changes (lazy loading, image sizing, code splitting) that moved the needle on real projects.",
    link: "https://mohamedabayazid.wordpress.com/",
    date: "2026-04-30",
    readTime: "6 min read",
    category: "Performance",
    external: true,
  },
  {
    id: "static-4",
    title: "Dark Mode Done Right: A Token-Based Approach with Tailwind CSS",
    excerpt:
      "Stop duplicating dark: classes everywhere. Here's how a small set of CSS variables can drive theming across an entire codebase with zero extra logic.",
    link: "https://mohamedabayazid.wordpress.com/",
    date: "2026-04-10",
    readTime: "5 min read",
    category: "Design",
    external: true,
  },
  {
    id: "static-5",
    title:
      "Structured Data 101: JSON-LD for Developers Who Hate Reading Schema Docs",
    excerpt:
      "A no-nonsense introduction to schema.org markup — what actually moves the needle for search visibility, and what's safe to skip for most projects.",
    link: "https://mohamedabayazid.wordpress.com/",
    date: "2026-03-18",
    readTime: "8 min read",
    category: "SEO",
    external: true,
  },
  {
    id: "static-6",
    title:
      "From Canonical Tags to Crawl Budgets: The SEO Audits I Actually Run",
    excerpt:
      "A field-tested checklist for auditing any live site — the exact issues (canonical mismatches, missing sitemaps, orphaned pages) I look for first.",
    link: "https://mohamedabayazid.wordpress.com/",
    date: "2026-02-27",
    readTime: "10 min read",
    category: "SEO",
    external: true,
  },
];

function decodeHtml(html: string) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

function stripHtml(html: string) {
  return decodeHtml(html.replace(/<[^>]*>/g, "")).trim();
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function estimateReadTime(excerpt: string) {
  const words = excerpt.split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 40));
  return `${minutes} min read`;
}

export default function BlogPosts() {
  const [livePosts, setLivePosts] = useState<Post[]>([]);
  const [status, setStatus] = useState<"loading" | "done">("loading");

  useEffect(() => {
    let isMounted = true;

    fetch("https://mohamedabayazid.wordpress.com/wp-json/wp/v2/posts?_embed")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch posts");
        return res.json();
      })
      .then((data: WpPost[]) => {
        if (!isMounted) return;
        const mapped: Post[] = data.map((p) => ({
          id: `wp-${p.id}`,
          title: decodeHtml(p.title.rendered),
          excerpt: stripHtml(p.excerpt.rendered),
          link: p.link,
          date: p.date,
          readTime: estimateReadTime(stripHtml(p.excerpt.rendered)),
          category: "SEO",
          image: p._embedded?.["wp:featuredmedia"]?.[0]?.source_url,
          external: true,
        }));
        setLivePosts(mapped);
        setStatus("done");
      })
      .catch(() => {
        if (isMounted) setStatus("done");
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Always show at least 6 posts: live posts first, topped up with
  // curated static articles so the page is never empty or sparse.
  const seenTitles = new Set(livePosts.map((p) => p.title));
  const filler = staticPosts.filter((p) => !seenTitles.has(p.title));
  const posts = [...livePosts, ...filler].slice(
    0,
    Math.max(6, livePosts.length)
  );

  return (
    <section className="max-w-6xl mx-auto text-center mb-16 px-5" id="blog">
      <Helmet>
        <title>Blog | Mohamed Abayazid</title>
        <meta
          name="description"
          content="Articles on front-end development, React, technical SEO, and building bilingual web experiences by Mohamed Abayazid."
        />
      </Helmet>

      <h2 className="text-[var(--accent)] text-3xl font-bold mb-3">
        Latest Articles
      </h2>
      <p className="text-[var(--text-secondary)] text-sm sm:text-base mb-8 max-w-xl mx-auto">
        Notes on React, technical SEO, and building fast, bilingual web
        experiences.
      </p>
      <div className="w-20 h-1 bg-[var(--accent)] mx-auto mb-10 rounded-full"></div>

      {status === "loading" && livePosts.length === 0 && (
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="bg-[var(--bg-card)] border-2 border-[var(--border-default)] rounded-xl p-5 text-left animate-pulse"
            >
              <div className="h-5 w-20 rounded-full mb-4 bg-[var(--border-default)]" />
              <div className="h-5 w-3/4 rounded mb-3 bg-[var(--border-default)]" />
              <div className="h-3 w-full rounded mb-2 bg-[var(--border-default)]" />
              <div className="h-3 w-5/6 rounded mb-5 bg-[var(--border-default)]" />
              <div className="h-8 w-24 rounded-md bg-[var(--border-default)]" />
            </div>
          ))}
        </div>
      )}

      {(status === "done" || livePosts.length > 0) && (
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col bg-[var(--bg-card)] border-2 border-[var(--border-default)] rounded-xl overflow-hidden text-left hover:border-[var(--accent)] hover:shadow-[0_0_25px_var(--accent)]/20 transition-all duration-300"
            >
              {post.image ? (
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  width={400}
                  height={180}
                  className="w-full h-44 object-cover"
                />
              ) : (
                <div className="w-full h-2 bg-[var(--accent)]" />
              )}

              <div className="flex flex-col flex-1 p-5">
                <span
                  className={`self-start text-[11px] font-bold px-2.5 py-1 rounded-full border mb-3 ${
                    categoryStyle[post.category] ||
                    "bg-[var(--bg-page)] text-[var(--text-secondary)] border-[var(--border-default)]"
                  }`}
                >
                  {post.category}
                </span>

                <h3 className="text-[var(--text-primary)] font-bold text-lg leading-snug mb-2">
                  {post.title}
                </h3>

                <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-4 text-xs text-[var(--text-muted)] mb-4">
                  <span className="flex items-center gap-1">
                    <FaCalendarAlt className="text-[10px]" />
                    {formatDate(post.date)}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaClock className="text-[10px]" />
                    {post.readTime}
                  </span>
                </div>

                <a
                  href={post.link}
                  target={post.external ? "_blank" : undefined}
                  rel={post.external ? "noreferrer" : undefined}
                  className="btn-outline no-underline text-sm mt-auto self-start"
                >
                  Read More
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
