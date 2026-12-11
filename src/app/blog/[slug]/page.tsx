import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPostSlugs, getPostBySlug, getRelatedPosts } from "@/lib/blog";
import { getLatestApkRelease } from "@/lib/github-release";
import { DEVELOPER, SITE_LOGO_URL, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 300;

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
  const release = await getLatestApkRelease();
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
        sameAs: [
          DEVELOPER.githubUrl,
          DEVELOPER.appRepoUrl,
          DEVELOPER.websiteRepoUrl,
          DEVELOPER.instagramUrl,
        ],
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
          fontWeight: 500,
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
          background: "var(--surface)",
          border: "1px solid var(--hairline)",
          borderRadius: "24px",
          padding: "32px",
          marginBottom: "28px",
        }}
      >
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "14px", alignItems: "center" }}>
          <span
            style={{
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              padding: "4px 12px",
              borderRadius: "999px",
              background: "var(--canvas)",
              border: "1px solid var(--hairline)",
              color: "var(--ink)",
            }}
          >
            {post.category}
          </span>
          <span style={{ fontSize: "12px", color: "var(--muted)" }}>
            {post.readingTime} · Updated {post.updatedAt}
          </span>
        </div>
        <h1
          style={{
            fontSize: "clamp(28px, 4vw, 42px)",
            fontWeight: 400,
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            margin: "0 0 14px",
          }}
        >
          {post.title}
        </h1>
        <p style={{ fontSize: "17px", color: "var(--muted)", lineHeight: 1.65, margin: 0 }}>
          {post.description}
        </p>
      </header>

      {/* Table of Contents */}
      {post.headings.length > 0 && (
        <aside
          style={{
            background: "var(--surface)",
            border: "1px solid var(--hairline)",
            borderRadius: "20px",
            padding: "20px 24px",
            marginBottom: "28px",
          }}
        >
          <strong style={{ display: "block", fontSize: "13px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "10px" }}>
            In this guide
          </strong>
          <ul style={{ margin: 0, paddingLeft: "18px", display: "grid", gap: "6px", fontSize: "14px" }}>
            {post.headings
              .filter((h) => h.level === 2)
              .map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`} style={{ fontWeight: 500, textDecoration: "underline", color: "var(--moss)" }}>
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
          background: "var(--surface)",
          border: "1px solid var(--hairline)",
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
          background: "var(--surface)",
          border: "1px solid var(--hairline)",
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
          <strong style={{ display: "block", fontSize: "20px", fontWeight: 500, marginBottom: "4px" }}>
            Manage your Android files faster with My File
          </strong>
          <span style={{ fontSize: "14px", color: "var(--muted)" }}>
            Clean storage analysis, built-in viewers, cloud drives, and local network access.
          </span>
        </div>
        <a
          href={release.downloadUrl}
          className="pill-btn pill-btn-primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          {release.hasApk ? "Download APK" : "Download App"} &rarr;
        </a>
      </section>

      {/* Related Posts */}
      {related.length > 0 && (
        <section style={{ marginTop: "48px" }}>
          <h2 style={{ fontSize: "26px", fontWeight: 400, letterSpacing: "-0.02em", marginBottom: "18px" }}>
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
                  background: "var(--surface)",
                  border: "1px solid var(--hairline)",
                  borderRadius: "18px",
                  padding: "20px",
                  textDecoration: "none",
                }}
              >
                <span style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--muted)" }}>
                  {r.category}
                </span>
                <h3 style={{ fontSize: "16px", fontWeight: 500, marginTop: "8px", marginBottom: "8px", color: "var(--ink)" }}>
                  {r.title}
                </h3>
                <span style={{ fontSize: "12px", fontWeight: 500, color: "var(--moss)" }}>Read &rarr;</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
