"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog";

const PAGE_SIZE = 12;

export function BlogIndexClient({
  posts,
  categories,
}: {
  posts: BlogPostMeta[];
  categories: string[];
}) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCat = activeCategory === "All" || post.category === activeCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [posts, query, activeCategory]);

  const visiblePosts = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <div>
      {/* Search & Category Filters */}
      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--hairline)",
          borderRadius: "24px",
          padding: "22px",
          marginBottom: "32px",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisibleCount(PAGE_SIZE);
          }}
          placeholder="Search guides, Android errors, storage tips, or topics..."
          aria-label="Search blog posts"
          style={{
            width: "100%",
            padding: "13px 18px",
            borderRadius: "999px",
            border: "1px solid var(--hairline)",
            background: "var(--canvas)",
            fontSize: "15px",
            color: "var(--ink)",
            outline: "none",
          }}
        />
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {["All", ...categories].map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={active ? "pill-btn pill-btn-primary pill-btn-sm" : "pill-btn pill-btn-subtle pill-btn-sm"}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <div style={{ fontSize: "13px", color: "var(--muted)", fontWeight: 500 }}>
          Showing {visiblePosts.length} of {filtered.length} articles
        </div>
      </div>

      {/* Post Grid */}
      {visiblePosts.length === 0 ? (
        <div
          style={{
            background: "var(--surface)",
            border: "1px solid var(--hairline)",
            borderRadius: "24px",
            padding: "48px 24px",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontSize: "22px", fontWeight: 500, marginBottom: "8px" }}>
            No matching guides found
          </h2>
          <p style={{ color: "var(--muted)", margin: 0 }}>
            Try another keyword or switch back to All categories.
          </p>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "20px",
          }}
        >
          {visiblePosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--hairline)",
                borderRadius: "22px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "16px",
                textDecoration: "none",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "12px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 600,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      padding: "4px 12px",
                      borderRadius: "999px",
                      border: "1px solid var(--hairline)",
                      background: "var(--canvas)",
                      color: "var(--ink)",
                    }}
                  >
                    {post.category}
                  </span>
                  <span style={{ fontSize: "12px", color: "var(--muted)" }}>
                    {post.readingTime}
                  </span>
                </div>
                <h2
                  style={{
                    fontSize: "19px",
                    fontWeight: 500,
                    lineHeight: 1.3,
                    letterSpacing: "-0.02em",
                    margin: "0 0 8px",
                    color: "var(--ink)",
                  }}
                >
                  {post.title}
                </h2>
                <p style={{ fontSize: "14px", color: "var(--muted)", margin: 0, lineHeight: 1.6 }}>
                  {post.description}
                </p>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: "12px",
                  fontWeight: 500,
                  paddingTop: "12px",
                  borderTop: "1px solid var(--hairline)",
                  color: "var(--ink)",
                }}
              >
                <span style={{ color: "var(--muted)" }}>{post.date}</span>
                <span>Read guide &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Load More */}
      {hasMore && (
        <div style={{ textAlign: "center", marginTop: "36px" }}>
          <button
            type="button"
            className="pill-btn pill-btn-outline"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
          >
            Load more articles ({filtered.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
