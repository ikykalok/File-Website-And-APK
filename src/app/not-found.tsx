import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found - My File",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <main
      className="container"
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
      <Link href="/" className="hero-logo-link" style={{ marginBottom: "24px" }}>
        <img
          src="/assets/my-file-logo.png"
          alt="My File Logo"
          className="hero-logo"
          width={96}
          height={96}
          style={{ width: "96px", height: "96px", animation: "none" }}
        />
      </Link>
      <p className="caption-uppercase" style={{ color: "var(--muted)", marginBottom: "12px" }}>
        ERROR 404
      </p>
      <h1 className="display-md" style={{ marginBottom: "16px" }}>
        Page not found
      </h1>
      <p className="body-md" style={{ color: "var(--muted)", maxWidth: "420px", marginBottom: "32px" }}>
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link href="/" className="btn btn-primary ripple">
        Back to Home
      </Link>
    </main>
  );
}
