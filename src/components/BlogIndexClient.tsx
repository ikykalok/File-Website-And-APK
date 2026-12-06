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
          background: "var(--offwhite)",
          border: "1.5px solid var(--ink)",
          borderRadius: "22px",
          padding: "20px",
          marginBottom: "28px",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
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
            padding: "12px 16px",
            borderRadius: "14px",
            border: "1.5px solid var(--ink)",
            background: "#FFFFFF",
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
                style={{
                  padding: "6px 14px",
                  borderRadius: "999px",
                  border: "1.5px solid var(--ink)",
                  background: active ? "var(--yellow)" : "#FFFFFF",
                  color: "var(--ink)",
                  fontSize: "12px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <div style={{ fontSize: "13px", color: "var(--muted)", fontWeight: 600 }}>
          Showing {visiblePosts.length} of {filtered.length} articles
        </div>
      </div>

      {/* Post Grid */}
      {visiblePosts.length === 0 ? (
        <div
          style={{
            background: "var(--offwhite)",
            border: "1.5px solid var(--ink)",
            borderRadius: "22px",
            padding: "48px 24px",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontSize: "22px", fontWeight: 800, marginBottom: "8px" }}>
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
          {visiblePosts.map((post, idx) => {
            const bg =
              idx % 3 === 0
                ? "var(--offwhite)"
                : idx % 3 === 1
                ? "var(--lavender)"
                : "var(--yellow)";
            return (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                style={{
                  background: bg,
                  border: "1.5px solid var(--ink)",
                  borderRadius: "22px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "14px",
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
                      marginBottom: "10px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: 800,
                        padding: "3px 10px",
                        borderRadius: "999px",
                        border: "1.5px solid var(--ink)",
                        background: "#FFFFFF",
                      }}
                    >
                      {post.category}
                    </span>
                    <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--muted)" }}>
                      {post.readingTime}
                    </span>
                  </div>
                  <h2
                    style={{
                      fontSize: "19px",
                      fontWeight: 800,
                      lineHeight: 1.25,
                      marginBottom: "8px",
                    }}
                  >
                    {post.title}
                  </h2>
                  <p style={{ fontSize: "14px", color: "var(--muted)", margin: 0, lineHeight: 1.55 }}>
                    {post.description}
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: "12px",
                    fontWeight: 700,
                    paddingTop: "10px",
                    borderTop: "1.5px solid rgba(23, 21, 18, 0.12)",
                  }}
                >
                  <span>{post.date}</span>
                  <span>Read guide &rarr;</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* Load More */}
      {hasMore && (
        <div style={{ textAlign: "center", marginTop: "36px" }}>
          <button
            type="button"
            className="button"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
          >
            Load more articles ({filtered.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
