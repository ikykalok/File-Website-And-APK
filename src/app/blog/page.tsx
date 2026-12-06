import type { Metadata } from "next";
import Link from "next/link";
import { getAllCategories, getAllPostMeta } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog - My File | Android File Management & Storage Guides",
  description:
    "Practical guides on Android file management, storage cleanup, image and document organization, cloud backups, and mobile privacy.",
};

export default function BlogIndexPage() {
  const posts = getAllPostMeta();
  const categories = getAllCategories();

  return (
    <main className="section" style={{ paddingBlock: "56px 96px" }}>
      <div style={{ marginBottom: "28px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <Link href="/" className="button button-small">
          &larr; Back to My File
        </Link>
        <span style={{ fontSize: "13px", fontWeight: 700, color: "var(--muted)" }}>
          {posts.length} Guides Published
        </span>
      </div>

      <header style={{ marginBottom: "36px" }}>
        <div className="section-label">Knowledge Base</div>
        <h1 style={{ fontSize: "clamp(34px, 4.5vw, 56px)", letterSpacing: "-2px", marginBottom: "12px" }}>
          My File <span>Guides</span>
        </h1>
        <p style={{ color: "var(--muted)", maxWidth: "640px", fontSize: "16px", lineHeight: 1.6 }}>
          Clear, practical tutorials on Android file management, storage analysis, document
          formats, cloud backups, and mobile privacy.
        </p>
      </header>

      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "32px" }}>
        {categories.map((cat) => (
          <span
            key={cat}
            style={{
              padding: "6px 14px",
              borderRadius: "999px",
              border: "1.5px solid var(--ink)",
              background: "var(--offwhite)",
              fontSize: "12px",
              fontWeight: 700,
            }}
          >
            {cat}
          </span>
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "18px",
        }}
      >
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "22px",
              background: "var(--offwhite)",
              border: "1.5px solid var(--ink)",
              borderRadius: "20px",
              gap: "12px",
            }}
          >
            <div>
              <span
                style={{
                  display: "inline-block",
                  fontSize: "11px",
                  fontWeight: 800,
                  padding: "3px 10px",
                  borderRadius: "999px",
                  background: "var(--yellow)",
                  border: "1.5px solid var(--ink)",
                  marginBottom: "10px",
                }}
              >
                {post.category}
              </span>
              <h2 style={{ fontSize: "18px", fontWeight: 800, lineHeight: 1.3, marginBottom: "8px" }}>
                {post.title}
              </h2>
              <p style={{ fontSize: "13px", color: "var(--muted)", lineHeight: 1.55, margin: 0 }}>
                {post.description}
              </p>
            </div>
            <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--ink)" }}>
              {post.readingTime} min read · {post.datePublished}
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
