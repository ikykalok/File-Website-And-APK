"use client";

import { useState } from "react";
import { DEVELOPER } from "@/lib/site";

interface AboutSupportSectionProps {
  apkDownloadUrl: string;
  latestVersion: string | null;
  hasApk: boolean;
  fileSizeLabel: string | null;
}

const UPI_ID = "7014180967@fam";

export function AboutSupportSection({
  apkDownloadUrl,
  latestVersion,
  hasApk,
  fileSizeLabel,
}: AboutSupportSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyUpi = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(UPI_ID);
      } else {
        const el = document.createElement("textarea");
        el.value = UPI_ID;
        el.setAttribute("readonly", "");
        el.style.position = "absolute";
        el.style.left = "-9999px";
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const versionDetail = hasApk && latestVersion
    ? ` (${latestVersion}${fileSizeLabel ? ` · ${fileSizeLabel}` : ""})`
    : " (GitHub Releases)";

  return (
    <section className="section about-support" id="about" aria-label="About and Support">
      <div className="about-support-grid">
        {/* Left Card: About */}
        <article className="about-support-card">
          <div>
            <div className="about-support-badge">
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span>BUILT BY A STUDENT</span>
            </div>
            <h2>Hi, I&apos;m Alok.</h2>
            <p>
              I&apos;m a student and independent developer who built My File out of a passion for a
              clean, ad-free, offline-first file manager on Android—combining calm editorial
              clarity, fast storage performance, and open development without corporate clutter.
            </p>
          </div>

          <div className="about-support-actions-row">
            <a
              href={DEVELOPER.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn pill-btn-outline"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.3 4 5 5 0 0 0 19.1.5S18 0 15 1.9a13.4 13.4 0 0 0-7 0C5 0 3.9.5 3.9.5A5 5 0 0 0 3.7 4a5.4 5.4 0 0 0-1.5 3.7c0 5.3 3.5 6.5 6.8 6.9A4.8 4.8 0 0 0 8 18v4" />
              </svg>
              <span>GitHub</span>
            </a>
            <a
              href={DEVELOPER.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn pill-btn-outline"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>Instagram</span>
            </a>
          </div>
        </article>

        {/* Right Card: Support & Download */}
        <article className="about-support-card" id="support">
          <div>
            <div className="about-support-badge">
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
              <span>READY TO EXPLORE?</span>
            </div>
            <h2>Get My File on Android.</h2>
            <p>
              Download the latest verified APK release directly from GitHub, or fuel independent
              open-source development.{versionDetail}
            </p>
          </div>

          <div className="about-support-actions-stack">
            <div className="about-support-actions-row">
              <a
                href={apkDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn pill-btn-primary"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3v12" />
                  <path d="m7 10 5 5 5-5" />
                  <path d="M5 21h14" />
                </svg>
                <span>{hasApk ? "Download APK" : "Download App"}</span>
              </a>
              <a
                href={DEVELOPER.buyMeACoffeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn pill-btn-outline"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M10 2v2" />
                  <path d="M14 2v2" />
                  <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" />
                  <path d="M6 2v2" />
                </svg>
                <span>Buy Me a Coffee</span>
              </a>
            </div>
            <button
              type="button"
              onClick={handleCopyUpi}
              className="pill-btn pill-btn-subtle about-btn-full"
              aria-live="polite"
            >
              {copied ? (
                <>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                  <span>Copied: {UPI_ID}</span>
                </>
              ) : (
                <>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                  </svg>
                  <span>Support ({UPI_ID})</span>
                </>
              )}
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
