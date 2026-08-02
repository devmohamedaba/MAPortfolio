// scripts/generate-sitemap.js
// Generates public/sitemap.xml automatically before each build,
// combining static routes with live WordPress blog posts.

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_URL = "https://mohamedabayazid.vercel.app";
const WP_API = "https://mohamedabayazid.wordpress.com/wp-json/wp/v2/posts";

const staticRoutes = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/blog", priority: "0.8", changefreq: "weekly" },
  { path: "/projects", priority: "0.9", changefreq: "weekly" },
  {
    path: "/case-study/lahazat-moments",
    priority: "0.9",
    changefreq: "monthly",
  },
  { path: "/services/web-development", priority: "0.8", changefreq: "monthly" },
  { path: "/services/ui-ux-design", priority: "0.8", changefreq: "monthly" },
  {
    path: "/services/seo-optimization",
    priority: "0.8",
    changefreq: "monthly",
  },
  {
    path: "/services/deployment-hosting",
    priority: "0.8",
    changefreq: "monthly",
  },
  { path: "/privacy-policy", priority: "0.3", changefreq: "yearly" },
];

async function fetchBlogSlugs() {
  try {
    const res = await fetch(`${WP_API}?per_page=100`);
    if (!res.ok) throw new Error(`WP API responded ${res.status}`);
    const posts = await res.json();
    return posts.map((p) => ({
      // Blog posts currently link out to WordPress directly (post.link),
      // so they are not separate internal routes yet. Once/if internal
      // blog detail pages exist (e.g. /blog/:slug), map them here instead.
      link: p.link,
      modified: p.modified_gmt,
    }));
  } catch (err) {
    console.warn(
      "generate-sitemap: could not fetch WordPress posts, continuing with static routes only.",
      err.message
    );
    return [];
  }
}

function buildXml(urls) {
  const body = urls
    .map(
      (u) => `  <url>
    <loc>${u.loc}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}

async function main() {
  const staticUrls = staticRoutes.map((r) => ({
    loc: `${SITE_URL}${r.path}`,
    changefreq: r.changefreq,
    priority: r.priority,
  }));

  // Blog posts currently live on WordPress.com itself, so they don't need
  // separate <url> entries in this site's sitemap yet. This block is kept
  // so it's a one-line change once internal /blog/:slug routes exist.
  await fetchBlogSlugs();

  const xml = buildXml(staticUrls);
  const outPath = path.join(__dirname, "..", "public", "sitemap.xml");
  fs.writeFileSync(outPath, xml, "utf-8");
  console.log(`sitemap.xml generated with ${staticUrls.length} URLs`);
}

main();
