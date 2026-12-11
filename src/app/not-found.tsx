import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found — My File",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <main
      className="section"
      style={{
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "80px 24px",
      }}
    >
      <div className="editorial-pill-tag" style={{ marginBottom: "14px" }}>
        Error 404
      </div>
      <h1
        style={{
          fontSize: "clamp(36px, 5vw, 52px)",
          fontWeight: 300,
          letterSpacing: "-0.03em",
          marginBottom: "16px",
        }}
      >
        Page not found
      </h1>
      <p style={{ color: "var(--muted)", maxWidth: "420px", marginBottom: "32px", fontSize: "16px", lineHeight: 1.65 }}>
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link href="/" className="pill-btn pill-btn-primary">
        Back to Home &rarr;
      </Link>
    </main>
  );
}
