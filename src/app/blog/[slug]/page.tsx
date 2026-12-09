import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPostSlugs, getPostBySlug, getRelatedPosts } from "@/lib/blog";
import { GITHUB_LATEST_RELEASE_FALLBACK } from "@/lib/github";
import { DEVELOPER, SITE_LOGO_URL, SITE_NAME, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found - My File" };
  }
  const canonicalPath = `/blog/${post.slug}`;
  return {
    title: `${post.title} | My File Blog`,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: post.author, url: DEVELOPER.githubUrl }],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: canonicalPath,
      siteName: SITE_NAME,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updatedAt,
      authors: [post.author],
      images: [
        {
          url: SITE_LOGO_URL,
          width: 512,
          height: 512,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary",
      title: post.title,
      description: post.description,
      images: [SITE_LOGO_URL],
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

  const related = getRelatedPosts(post, 6);
  const postUrl = `${SITE_URL}/blog/${post.slug}`;

  const graphItems: Record<string, unknown>[] = [
    {
      "@type": "Article",
      "@id": `${postUrl}#article`,
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.updatedAt,
      image: SITE_LOGO_URL,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": postUrl,
      },
      author: {
        "@type": "Person",
        name: post.author === "My File Team" ? DEVELOPER.name : post.author,
        url: DEVELOPER.githubUrl,
        sameAs: [DEVELOPER.githubUrl, DEVELOPER.repoUrl, DEVELOPER.instagramUrl],
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: SITE_LOGO_URL,
        },
      },
      articleSection: post.category,
      keywords: post.tags.join(", "),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${postUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
      ],
    },
  ];

  if (post.faqs.length > 0) {
    graphItems.push({
      "@type": "FAQPage",
      "@id": `${postUrl}#faq`,
      mainEntity: post.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
        },
      })),
    });
  }

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": graphItems,
  };

  return (
    <main className="section" style={{ maxWidth: "920px", paddingBlock: "48px 96px" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />

      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          fontSize: "13px",
          fontWeight: 700,
          color: "var(--muted)",
          marginBottom: "24px",
        }}
      >
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/blog">Blog</Link>
        <span>/</span>
        <span style={{ color: "var(--ink)" }}>{post.category}</span>
      </nav>

      {/* Article Header */}
      <header
        style={{
          background: "var(--offwhite)",
          border: "1.5px solid var(--ink)",
          borderRadius: "24px",
          padding: "32px",
          marginBottom: "32px",
        }}
      >
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "14px" }}>
          <span
            style={{
              fontSize: "12px",
              fontWeight: 800,
              padding: "4px 12px",
              borderRadius: "999px",
              background: "var(--yellow)",
              border: "1.5px solid var(--ink)",
            }}
          >
            {post.category}
          </span>
          <span style={{ fontSize: "12px", fontWeight: 700, color: "var(--muted)", padding: "4px 0" }}>
            {post.readingTime} · Updated {post.updatedAt}
          </span>
        </div>
        <h1 style={{ fontSize: "clamp(28px, 4vw, 44px)", lineHeight: 1.12, letterSpacing: "-1.5px", marginBottom: "14px" }}>
          {post.title}
        </h1>
        <p style={{ fontSize: "17px", color: "var(--muted)", lineHeight: 1.6, margin: 0 }}>
          {post.description}
        </p>
      </header>

      {/* Table of Contents */}
      {post.headings.length > 0 && (
        <aside
          style={{
            background: "var(--lavender)",
            border: "1.5px solid var(--ink)",
            borderRadius: "20px",
            padding: "20px 24px",
            marginBottom: "32px",
          }}
        >
          <strong style={{ display: "block", fontSize: "14px", fontWeight: 800, marginBottom: "10px" }}>
            In this guide
          </strong>
          <ul style={{ margin: 0, paddingLeft: "18px", display: "grid", gap: "6px", fontSize: "14px" }}>
            {post.headings
              .filter((h) => h.level === 2)
              .map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`} style={{ fontWeight: 600, textDecoration: "underline" }}>
                    {h.text}
                  </a>
                </li>
              ))}
          </ul>
        </aside>
      )}

      {/* MDX Body */}
      <article
        className="blog-prose"
        style={{
          background: "var(--offwhite)",
          border: "1.5px solid var(--ink)",
          borderRadius: "24px",
          padding: "32px",
          lineHeight: 1.75,
          fontSize: "16px",
        }}
      >
        <MDXRemote source={post.content} />
      </article>

      {/* CTA */}
      <section
        style={{
          marginTop: "36px",
          background: "var(--yellow)",
          border: "1.5px solid var(--ink)",
          borderRadius: "24px",
          padding: "28px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <div>
          <strong style={{ display: "block", fontSize: "20px", fontWeight: 800, marginBottom: "4px" }}>
            Manage your Android files faster with My File
          </strong>
          <span style={{ fontSize: "14px", color: "var(--ink)" }}>
            Clean storage analysis, built-in viewers, cloud drives, and local network access.
          </span>
        </div>
        <a
          href={GITHUB_LATEST_RELEASE_FALLBACK}
          className="button"
          target="_blank"
          rel="noopener noreferrer"
          style={{ background: "#FFFFFF" }}
        >
          Download Free APK
        </a>
      </section>

      {/* Related Posts */}
      {related.length > 0 && (
        <section style={{ marginTop: "48px" }}>
          <h2 style={{ fontSize: "26px", fontWeight: 800, marginBottom: "18px" }}>
            Related guides
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "16px",
            }}
          >
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/blog/${r.slug}`}
                style={{
                  background: "var(--offwhite)",
                  border: "1.5px solid var(--ink)",
                  borderRadius: "18px",
                  padding: "18px",
                  textDecoration: "none",
                }}
              >
                <span style={{ fontSize: "11px", fontWeight: 800, color: "var(--muted)" }}>
                  {r.category}
                </span>
                <h3 style={{ fontSize: "16px", fontWeight: 800, marginTop: "6px", marginBottom: "6px" }}>
                  {r.title}
                </h3>
                <span style={{ fontSize: "12px", fontWeight: 700 }}>Read &rarr;</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
