import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPostMeta, getPostBySlug, renderMarkdownToHtml } from "@/lib/blog";

export async function generateStaticParams() {
  return getAllPostMeta().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article Not Found - My File" };

  return {
    title: `${post.title} - My File`,
    description: post.description,
    keywords: [post.primaryKeyword, ...post.secondaryKeywords].filter(Boolean),
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getAllPostMeta()
    .filter((p) => p.category === post.category && p.slug !== post.slug)
    .slice(0, 3);

  const html = renderMarkdownToHtml(post.content);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    author: { "@type": "Organization", name: post.author },
  };

  return (
    <main className="section" style={{ maxWidth: "820px", paddingBlock: "56px 96px" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" style={{ marginBottom: "24px", fontSize: "13px", fontWeight: 700, color: "var(--muted)" }}>
        <Link href="/" style={{ textDecoration: "underline" }}>
          Home
        </Link>{" "}
        /{" "}
        <Link href="/blog" style={{ textDecoration: "underline" }}>
          Blog
        </Link>{" "}
        / <span>{post.category}</span>
      </nav>

      <article
        style={{
          background: "var(--offwhite)",
          border: "1.5px solid var(--ink)",
          borderRadius: "24px",
          padding: "32px 28px",
        }}
      >
        <span
          style={{
            display: "inline-block",
            fontSize: "11px",
            fontWeight: 800,
            padding: "4px 12px",
            borderRadius: "999px",
            background: "var(--yellow)",
            border: "1.5px solid var(--ink)",
            marginBottom: "14px",
          }}
        >
          {post.category}
        </span>
        <h1 style={{ fontSize: "clamp(28px, 4vw, 44px)", lineHeight: 1.1, letterSpacing: "-1.5px", marginBottom: "12px" }}>
          {post.title}
        </h1>
        <p style={{ fontSize: "13px", color: "var(--muted)", fontWeight: 600, marginBottom: "28px" }}>
          {post.author} · Updated {post.dateModified} · {post.readingTime} min read
        </p>

        <div
          className="blog-prose"
          style={{ display: "flex", flexDirection: "column", gap: "16px", lineHeight: 1.7, fontSize: "16px" }}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>

      {related.length > 0 && (
        <section style={{ marginTop: "48px" }}>
          <h2 style={{ fontSize: "22px", fontWeight: 800, marginBottom: "16px" }}>Related Guides</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "14px" }}>
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                style={{
                  padding: "16px",
                  background: "var(--offwhite)",
                  border: "1.5px solid var(--ink)",
                  borderRadius: "16px",
                }}
              >
                <strong style={{ display: "block", fontSize: "14px", marginBottom: "6px" }}>{item.title}</strong>
                <span style={{ fontSize: "12px", color: "var(--muted)" }}>{item.readingTime} min read</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
