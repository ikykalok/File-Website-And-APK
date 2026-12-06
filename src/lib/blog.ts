import fs from "fs";
import path from "path";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export interface BlogPostMeta {
  title: string;
  slug: string;
  description: string;
  datePublished: string;
  dateModified: string;
  author: string;
  category: string;
  tags: string[];
  primaryKeyword: string;
  secondaryKeywords: string[];
  readingTime: number;
  featured: boolean;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

function parseFrontmatter(raw: string): { data: Record<string, unknown>; content: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { data: {}, content: raw };

  const yaml = match[1];
  const content = match[2];
  const data: Record<string, unknown> = {};
  let currentKey: string | null = null;
  let currentList: string[] | null = null;

  for (const line of yaml.split(/\r?\n/)) {
    const listMatch = line.match(/^\s*-\s+(.*)$/);
    if (listMatch && currentKey) {
      if (!currentList) currentList = [];
      currentList.push(listMatch[1].replace(/^["']|["']$/g, "").trim());
      data[currentKey] = currentList;
      continue;
    }

    const kvMatch = line.match(/^([a-zA-Z0-9_]+):\s*(.*)$/);
    if (kvMatch) {
      currentList = null;
      currentKey = kvMatch[1];
      const val = kvMatch[2].trim();
      if (val === "") {
        data[currentKey] = [];
        currentList = data[currentKey] as string[];
      } else if (val === "true") {
        data[currentKey] = true;
      } else if (val === "false") {
        data[currentKey] = false;
      } else if (/^\d+$/.test(val)) {
        data[currentKey] = Number(val);
      } else {
        data[currentKey] = val.replace(/^["']|["']$/g, "");
      }
    }
  }

  return { data, content };
}

let cachedPosts: BlogPostMeta[] | null = null;

export function getAllPostMeta(): BlogPostMeta[] {
  if (cachedPosts) return cachedPosts;
  if (!fs.existsSync(BLOG_DIR)) return [];

  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));
  const posts: BlogPostMeta[] = [];

  for (const file of files) {
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
    const { data } = parseFrontmatter(raw);
    const fallbackSlug = file.replace(/\.mdx?$/, "");
    posts.push({
      title: String(data.title || fallbackSlug),
      slug: String(data.slug || fallbackSlug),
      description: String(data.description || ""),
      datePublished: String(data.datePublished || "2026-12-06"),
      dateModified: String(data.dateModified || data.datePublished || "2026-12-06"),
      author: String(data.author || "My File Editorial Team"),
      category: String(data.category || "Android File Management"),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      primaryKeyword: String(data.primaryKeyword || ""),
      secondaryKeywords: Array.isArray(data.secondaryKeywords)
        ? data.secondaryKeywords.map(String)
        : [],
      readingTime: typeof data.readingTime === "number" ? data.readingTime : 5,
      featured: Boolean(data.featured),
    });
  }

  posts.sort((a, b) => b.datePublished.localeCompare(a.datePublished));
  cachedPosts = posts;
  return posts;
}

export function getPostBySlug(slug: string): BlogPost | null {
  if (!fs.existsSync(BLOG_DIR)) return null;
  const directPath = path.join(BLOG_DIR, `${slug}.mdx`);
  const filePath = fs.existsSync(directPath)
    ? directPath
    : fs
        .readdirSync(BLOG_DIR)
        .map((f) => path.join(BLOG_DIR, f))
        .find((p) => {
          const raw = fs.readFileSync(p, "utf8");
          const { data } = parseFrontmatter(raw);
          return data.slug === slug;
        });

  if (!filePath) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = parseFrontmatter(raw);
  return {
    title: String(data.title || slug),
    slug: String(data.slug || slug),
    description: String(data.description || ""),
    datePublished: String(data.datePublished || "2026-12-06"),
    dateModified: String(data.dateModified || data.datePublished || "2026-12-06"),
    author: String(data.author || "My File Editorial Team"),
    category: String(data.category || "Android File Management"),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    primaryKeyword: String(data.primaryKeyword || ""),
    secondaryKeywords: Array.isArray(data.secondaryKeywords)
      ? data.secondaryKeywords.map(String)
      : [],
    readingTime: typeof data.readingTime === "number" ? data.readingTime : 5,
    featured: Boolean(data.featured),
    content,
  };
}

export function getAllCategories(): string[] {
  const posts = getAllPostMeta();
  return Array.from(new Set(posts.map((p) => p.category))).sort();
}

export function renderMarkdownToHtml(md: string): string {
  const lines = md.split(/\r?\n/);
  const out: string[] = [];
  let inList = false;
  let inCode = false;

  const formatInline = (text: string) =>
    text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>")
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" style="text-decoration:underline;font-weight:600;">$1</a>');

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      if (inCode) {
        out.push("</code></pre>");
        inCode = false;
      } else {
        if (inList) {
          out.push("</ul>");
          inList = false;
        }
        out.push('<pre style="background:#FFFCF6;border:1.5px solid #171512;border-radius:14px;padding:14px;overflow-x:auto;"><code>');
        inCode = true;
      }
      continue;
    }
    if (inCode) {
      out.push(line.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"));
      continue;
    }

    const trimmed = line.trim();
    if (!trimmed) {
      if (inList) {
        out.push("</ul>");
        inList = false;
      }
      continue;
    }

    if (trimmed.startsWith("### ")) {
      if (inList) { out.push("</ul>"); inList = false; }
      out.push(`<h3>${formatInline(trimmed.slice(4))}</h3>`);
    } else if (trimmed.startsWith("## ")) {
      if (inList) { out.push("</ul>"); inList = false; }
      out.push(`<h2>${formatInline(trimmed.slice(3))}</h2>`);
    } else if (trimmed.startsWith("# ")) {
      if (inList) { out.push("</ul>"); inList = false; }
      out.push(`<h1>${formatInline(trimmed.slice(2))}</h1>`);
    } else if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      if (!inList) {
        out.push("<ul>");
        inList = true;
      }
      out.push(`<li>${formatInline(trimmed.slice(2))}</li>`);
    } else if (trimmed.startsWith("> ")) {
      if (inList) { out.push("</ul>"); inList = false; }
      out.push(`<blockquote style="border-left:3px solid #171512;padding-left:14px;margin:12px 0;color:#625D55;">${formatInline(trimmed.slice(2))}</blockquote>`);
    } else {
      if (inList) { out.push("</ul>"); inList = false; }
      out.push(`<p>${formatInline(trimmed)}</p>`);
    }
  }

  if (inList) out.push("</ul>");
  if (inCode) out.push("</code></pre>");
  return out.join("\n");
}
