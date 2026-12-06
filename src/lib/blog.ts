import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogPostMeta {
  title: string;
  slug: string;
  description: string;
  date: string;
  updatedAt: string;
  category: string;
  tags: string[];
  author: string;
  readingTime: string;
  featured: boolean;
  faqs: BlogFaq[];
}

export interface BlogPost extends BlogPostMeta {
  content: string;
  headings: { id: string; text: string; level: 2 | 3 }[];
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function extractHeadings(content: string): { id: string; text: string; level: 2 | 3 }[] {
  const lines = content.split("\n");
  const headings: { id: string; text: string; level: 2 | 3 }[] = [];
  for (const line of lines) {
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      const text = h2[1].trim();
      headings.push({ id: slugifyHeading(text), text, level: 2 });
      continue;
    }
    const h3 = line.match(/^###\s+(.+)$/);
    if (h3) {
      const text = h3[1].trim();
      headings.push({ id: slugifyHeading(text), text, level: 3 });
    }
  }
  return headings;
}

export function getAllPostSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getAllPostsMeta(): BlogPostMeta[] {
  const slugs = getAllPostSlugs();
  const posts = slugs
    .map((slug) => {
      const fullPath = path.join(BLOG_DIR, `${slug}.mdx`);
      const raw = fs.readFileSync(fullPath, "utf8");
      const { data } = matter(raw);
      return {
        title: String(data.title || slug),
        slug: String(data.slug || slug),
        description: String(data.description || ""),
        date: String(data.date || "2026-12-06"),
        updatedAt: String(data.updatedAt || data.date || "2026-12-06"),
        category: String(data.category || "My File Guides"),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        author: String(data.author || "My File Team"),
        readingTime: String(data.readingTime || "7 min read"),
        featured: Boolean(data.featured),
        faqs: Array.isArray(data.faqs) ? data.faqs : [],
      } satisfies BlogPostMeta;
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  return posts;
}

export function getPostBySlug(slug: string): BlogPost | null {
  const fullPath = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(fullPath)) return null;
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  return {
    title: String(data.title || slug),
    slug: String(data.slug || slug),
    description: String(data.description || ""),
    date: String(data.date || "2026-12-06"),
    updatedAt: String(data.updatedAt || data.date || "2026-12-06"),
    category: String(data.category || "My File Guides"),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    author: String(data.author || "My File Team"),
    readingTime: String(data.readingTime || "7 min read"),
    featured: Boolean(data.featured),
    faqs: Array.isArray(data.faqs) ? data.faqs : [],
    content,
    headings: extractHeadings(content),
  };
}

export function getRelatedPosts(current: BlogPostMeta, limit = 6): BlogPostMeta[] {
  const all = getAllPostsMeta().filter((p) => p.slug !== current.slug);
  const scored = all.map((p) => {
    let score = 0;
    if (p.category === current.category) score += 5;
    for (const tag of p.tags) {
      if (current.tags.includes(tag)) score += 2;
    }
    return { post: p, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.post);
}
