import type { Metadata } from "next";
import Link from "next/link";
import { getAllPostsMeta } from "@/lib/blog";
import { BlogIndexClient } from "@/components/BlogIndexClient";

export const metadata: Metadata = {
  title: "My File Blog – Android Storage, File Management & Transfer Guides",
  description:
    "Practical, step-by-step guides on Android storage cleanup, file management, Wi-Fi PC transfers, file formats, privacy, and My File tutorials.",
  openGraph: {
    title: "My File Blog – Android Storage & File Management Guides",
    description:
      "Practical, step-by-step guides on Android storage cleanup, file management, Wi-Fi PC transfers, and My File tutorials.",
    type: "website",
  },
};

export default function BlogIndexPage() {
  const posts = getAllPostsMeta();
  const categories = Array.from(new Set(posts.map((p) => p.category)));

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "My File Blog",
    description:
      "Android storage cleanup, file management, Wi-Fi file transfer, and My File guides.",
    numberOfItems: posts.length,
  };

  return (
    <main className="section" style={{ paddingBlock: "48px 96px" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "32px",
        }}
      >
        <Link href="/" className="button button-small">
          &larr; Back to My File
        </Link>
        <span className="section-label" style={{ marginBottom: 0 }}>
          {posts.length} Guides Published
        </span>
      </div>

      <header style={{ marginBottom: "36px", maxWidth: "760px" }}>
        <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)", letterSpacing: "-2px", marginBottom: "14px" }}>
          My File <span>Blog</span>
        </h1>
        <p style={{ fontSize: "17px", color: "var(--muted)", lineHeight: 1.6, margin: 0 }}>
          Clear, tested guides on Android storage cleanup, offline file management, Wi-Fi PC
          transfers, and getting the most out of My File.
        </p>
      </header>

      <BlogIndexClient posts={posts} categories={categories} />
    </main>
  );
}
