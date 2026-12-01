"use client";

import { useEffect, useRef } from "react";
import {
  fetchGitHubReleaseStats,
  GITHUB_LATEST_RELEASE_FALLBACK,
  GITHUB_RELEASES_URL,
  GITHUB_REPO_URL,
} from "@/lib/github";

const SCREENSHOTS = [
  { src: "/assets/screenshots/18003.png", title: "Home" },
  { src: "/assets/screenshots/18006.png", title: "Main Storage" },
  { src: "/assets/screenshots/18005.png", title: "File Actions" },
  { src: "/assets/screenshots/18008.png", title: "Storage Analysis" },
  { src: "/assets/screenshots/18007.png", title: "Cloud Storage" },
  { src: "/assets/screenshots/18009.png", title: "Downloads" },
  { src: "/assets/screenshots/18010.png", title: "Documents" },
  { src: "/assets/screenshots/18011.png", title: "New Files" },
  { src: "/assets/screenshots/18012.png", title: "Apps Manager" },
  { src: "/assets/screenshots/18013.png", title: "Remote Access" },
  { src: "/assets/screenshots/18014.png", title: "Network Access" },
  { src: "/assets/screenshots/18016.png", title: "Settings" },
  { src: "/assets/screenshots/18017.png", title: "About" },
  { src: "/assets/screenshots/18018.png", title: "Audio Player" },
];

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 1. Navbar scroll visibility & Mobile Menu
    const navbar = document.getElementById("navbar");
    const mobileToggle = document.getElementById("mobile-menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");

    const handleScroll = () => {
      if (navbar) {
        if (window.scrollY > 150) {
          navbar.classList.add("visible");
        } else {
          navbar.classList.remove("visible");
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    const toggleMobileMenu = () => {
      if (mobileMenu && mobileToggle) {
        const isOpen = mobileMenu.classList.toggle("open");
        mobileToggle.setAttribute("aria-expanded", String(isOpen));
      }
    };
    mobileToggle?.addEventListener("click", toggleMobileMenu);
    mobileMenu?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        mobileToggle?.setAttribute("aria-expanded", "false");
      });
    });

    // 2. Live Stats & Dynamic APK Download Integration
    const animateValue = (
      obj: HTMLElement,
      start: number,
      end: number,
      duration: number,
      prefix = "",
      suffix = ""
    ) => {
      let startTimestamp: number | null = null;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        const current = Math.floor(easeProgress * (end - start) + start);
        if (obj) obj.innerHTML = `${prefix}${current.toLocaleString()}${suffix}`;
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          if (obj) obj.innerHTML = `${prefix}${end.toLocaleString()}${suffix}`;
        }
      };
      window.requestAnimationFrame(step);
    };

    const loadGitHubData = async () => {
      const stats = await fetchGitHubReleaseStats();

      const starsEl = document.getElementById("stat-stars-text");
      if (starsEl) {
        if (stats.stars !== null) {
          animateValue(starsEl, 0, stats.stars, 1500, "", " GitHub Stars");
        } else {
          starsEl.textContent = "GitHub Repository";
        }
      }

      const dlEl = document.getElementById("stat-downloads-text");
      if (dlEl) {
        if (stats.totalApkDownloads !== null) {
          animateValue(dlEl, 0, stats.totalApkDownloads, 1500, "", " APK Downloads");
        } else {
          dlEl.textContent = "GitHub Releases";
        }
      }

      const verEl = document.getElementById("stat-version-text");
      if (verEl) {
        if (stats.latestVersion) {
          const dateStr = stats.latestReleaseDate
            ? ` • ${new Date(stats.latestReleaseDate).toLocaleDateString()}`
            : "";
          verEl.textContent = `${stats.latestVersion}${dateStr}`;
        } else {
          verEl.textContent = "Latest Release";
        }
      }

      const toastEl = document.getElementById("toast-feedback");
      document.querySelectorAll<HTMLAnchorElement>(".btn-download").forEach((btn) => {
        btn.href = stats.apkDownloadUrl;
        btn.addEventListener("click", () => {
          if (toastEl) {
            toastEl.textContent =
              stats.apkDownloadUrl !== GITHUB_LATEST_RELEASE_FALLBACK
                ? `Downloading ${stats.latestVersion || "latest"} APK...`
                : "Opening GitHub Releases...";
            toastEl.classList.add("show");
            setTimeout(() => toastEl.classList.remove("show"), 3000);
          }
        });
      });
    };
    loadGitHubData();

    // 3. Button Ripple Effect (Clicks & Touches)
    const createRipple = (event: MouseEvent | TouchEvent) => {
      const button = event.currentTarget as HTMLElement;
      if (!button) return;
      const circle = document.createElement("span");
      const diameter = Math.max(button.clientWidth, button.clientHeight);
      const radius = diameter / 2;

      let x: number, y: number;
      if ("touches" in event && event.touches && event.touches.length > 0) {
        x = event.touches[0].clientX - button.getBoundingClientRect().left;
        y = event.touches[0].clientY - button.getBoundingClientRect().top;
      } else {
        const mouseEvt = event as MouseEvent;
        x = mouseEvt.clientX - button.getBoundingClientRect().left;
        y = mouseEvt.clientY - button.getBoundingClientRect().top;
      }

      circle.style.width = circle.style.height = `${diameter}px`;
      circle.style.left = `${x - radius}px`;
      circle.style.top = `${y - radius}px`;
      circle.classList.add("ripple-span");

      const existingRipple = button.querySelector(".ripple-span");
      if (existingRipple) {
        existingRipple.remove();
      }

      button.appendChild(circle);
      setTimeout(() => circle.remove(), 600);
    };

    const rippleButtons = document.querySelectorAll(".btn.ripple");
    rippleButtons.forEach((btn) => {
      btn.addEventListener("mousedown", createRipple as EventListener);
      btn.addEventListener("touchstart", createRipple as EventListener, { passive: true });
    });

    // 4. FAQ Accordion Interaction
    const faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach((item) => {
      const question = item.querySelector(".faq-question");
      const answer = item.querySelector(".faq-answer") as HTMLElement;
      const icon = item.querySelector(".faq-icon");

      if (question && answer && icon) {
        question.addEventListener("click", () => {
          const isOpen = item.classList.contains("open");

          faqItems.forEach((otherItem) => {
            if (otherItem !== item) {
              otherItem.classList.remove("open");
              const otherIcon = otherItem.querySelector(".faq-icon");
              const otherAnswer = otherItem.querySelector(".faq-answer") as HTMLElement;
              if (otherIcon) otherIcon.textContent = "+";
              if (otherAnswer) otherAnswer.style.maxHeight = "";
            }
          });

          if (isOpen) {
            item.classList.remove("open");
            icon.textContent = "+";
            answer.style.maxHeight = "";
          } else {
            item.classList.add("open");
            icon.textContent = "−";
            answer.style.maxHeight = `${answer.scrollHeight + 36}px`;
          }
        });
      }
    });

    // 5. Scroll Animation Observers (Feature Cards & FAQ Items)
    const observerOptions = {
      root: null,
      rootMargin: "0px 0px -50px 0px",
      threshold: 0.1,
    };

    const featureObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const featureCards = document.querySelectorAll(".feature-card");
    featureCards.forEach((card, index) => {
      (card as HTMLElement).style.transitionDelay = `${index * 80}ms`;
      featureObserver.observe(card);
    });

    const faqObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    faqItems.forEach((item, index) => {
      (item as HTMLElement).style.transitionDelay = `${index * 60}ms`;
      faqObserver.observe(item);
    });

    // 6. General Reveal Elements Observer
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      mobileToggle?.removeEventListener("click", toggleMobileMenu);
    };
  }, []);

  return (
    <div ref={containerRef}>
      <nav id="navbar">
        <div className="container nav-inner">
          <a href="/" className="nav-logo display-font">
            <img
              src="/assets/my-file-logo.png"
              alt="My File Logo"
              className="nav-logo-img"
              width={38}
              height={38}
            />
            My File
          </a>
          <div className="nav-links">
            <a href="#features" className="nav-text-link">
              Features
            </a>
            <a href="#screenshots" className="nav-text-link">
              Screenshots
            </a>
            <a href="#faq" className="nav-text-link">
              FAQ
            </a>
            <div
              className="nav-download-container"
              style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              <a
                href={GITHUB_LATEST_RELEASE_FALLBACK}
                className="btn btn-primary ripple btn-download"
                style={{ height: "40px", padding: "0 20px", maxWidth: "max-content" }}
                target="_blank"
                rel="noopener noreferrer"
              >
                Download
              </a>
            </div>
            <button
              id="mobile-menu-toggle"
              className="nav-mobile-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded="false"
              type="button"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
        <div id="mobile-menu" className="nav-mobile-menu">
          <a href="#features" className="nav-text-link">
            Features
          </a>
          <a href="#screenshots" className="nav-text-link">
            Screenshots
          </a>
          <a href="#faq" className="nav-text-link">
            FAQ
          </a>
          <a href={GITHUB_REPO_URL} className="nav-text-link" target="_blank" rel="noopener noreferrer">
            Source Code
          </a>
          <a
            href={GITHUB_LATEST_RELEASE_FALLBACK}
            className="btn btn-primary ripple btn-download"
            style={{ width: "100%", textAlign: "center" }}
            target="_blank"
            rel="noopener noreferrer"
          >
            Download APK
          </a>
        </div>
      </nav>

      <header className="hero container">
        <a href="/" className="hero-logo-link reveal" aria-label="My File Home">
          <img
            src="/assets/my-file-logo.png"
            alt="My File - Smart Android File Manager Logo"
            className="hero-logo"
            width={112}
            height={112}
          />
        </a>
        <h1 className="display-xl reveal">
          Your files, your control
          <br />
          <span className="display-lg">Fast, smart, organized</span>
        </h1>
        <p className="hero-sub body-md reveal">
          Browse, analyze, and organize local, cloud, and network files on Android.
        </p>
        <div className="hero-ctas reveal">
          <a
            href={GITHUB_LATEST_RELEASE_FALLBACK}
            className="btn btn-primary ripple btn-download"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download APK
          </a>
          <a
            href={GITHUB_REPO_URL}
            className="btn btn-secondary ripple"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Source Code
          </a>
        </div>
      </header>

      <section className="ticker">
        <div className="container ticker-inner">
          <div className="ticker-item title-md reveal" id="stat-stars">
            <svg className="ticker-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span id="stat-stars-text">GitHub Stars</span>
          </div>
          <div className="ticker-item title-md reveal" id="stat-downloads">
            <svg className="ticker-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span id="stat-downloads-text">APK Downloads</span>
          </div>
          <div className="ticker-item title-md reveal" id="stat-version">
            <svg className="ticker-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
              <line x1="7" y1="7" x2="7.01" y2="7" />
            </svg>
            <span id="stat-version-text">Latest Release</span>
          </div>
        </div>
      </section>

      <section id="screenshots" className="screenshots">
        <div className="container screenshots-header reveal">
          <p className="caption" style={{ color: "var(--muted)", marginBottom: "8px" }}>
            See it in action
          </p>
          <h2 className="screenshots-title display-md">Built for the way you manage files</h2>
        </div>
        <div className="scroll-strip-wrapper">
          <div className="marquee-group">
            {SCREENSHOTS.map((shot, idx) => (
              <div className="phone-mockup-wrapper" key={`g1-${idx}`}>
                <img
                  src={shot.src}
                  alt={shot.title}
                  className="phone-mockup"
                  loading="lazy"
                  width={260}
                  height={560}
                />
                <p className="caption" style={{ color: "var(--muted)" }}>
                  {shot.title}
                </p>
              </div>
            ))}
          </div>
          <div className="marquee-group">
            {SCREENSHOTS.map((shot, idx) => (
              <div className="phone-mockup-wrapper" key={`g2-${idx}`}>
                <img
                  src={shot.src}
                  alt={shot.title}
                  className="phone-mockup"
                  loading="lazy"
                  width={260}
                  height={560}
                />
                <p className="caption" style={{ color: "var(--muted)" }}>
                  {shot.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="features container">
        <div className="features-header">
          <p className="caption" style={{ color: "var(--muted)", marginBottom: "var(--space-sm)" }}>
            Why My File
          </p>
          <h2 className="display-md" style={{ color: "var(--ink)", marginBottom: "var(--space-sm)" }}>
            Everything you need, nothing you don&apos;t
          </h2>
          <p className="body-md" style={{ color: "var(--muted)", maxWidth: "540px", margin: "0 auto" }}>
            Eight reasons people choose My File to organize and control their Android storage.
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-card feature-card-1 col-span-2 flex-row">
            <svg
              className="feature-icon-svg"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
            </svg>
            <div className="feature-content">
              <h3 className="title-md">Smart File Manager</h3>
              <p className="body-sm feature-body">
                Browse, copy, move, rename, and organize files across internal storage and SD cards.
              </p>
            </div>
          </div>

          <div className="feature-card feature-card-2">
            <svg
              className="feature-icon-svg"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
              <path d="M22 12A10 10 0 0 0 12 2v10z" />
            </svg>
            <div className="feature-content">
              <h3 className="title-md">Storage Analysis</h3>
              <p className="body-sm feature-body">
                Visualize storage usage, spot large files, and clear temporary cache files.
              </p>
            </div>
          </div>

          <div className="feature-card feature-card-3">
            <svg
              className="feature-icon-svg"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
            </svg>
            <div className="feature-content">
              <h3 className="title-md">Cloud Storage</h3>
              <p className="body-sm feature-body">
                Connect Google Drive, Dropbox, OneDrive, Box, Nextcloud, pCloud, and Yandex.
              </p>
            </div>
          </div>

          <div className="feature-card feature-card-4">
            <svg
              className="feature-icon-svg"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
              <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
              <line x1="6" x2="6.01" y1="6" y2="6" />
              <line x1="6" x2="6.01" y1="18" y2="18" />
            </svg>
            <div className="feature-content">
              <h3 className="title-md">Remote &amp; Network</h3>
              <p className="body-sm feature-body">
                Access files over SMB, FTP, SFTP, WebDAV, or transfer via local network.
              </p>
            </div>
          </div>

          <div className="feature-card feature-card-5">
            <svg
              className="feature-icon-svg"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
              <path d="M12 18h.01" />
            </svg>
            <div className="feature-content">
              <h3 className="title-md">Apps &amp; Split APKs</h3>
              <p className="body-sm feature-body">
                Manage installed apps and install split APK packages directly from your device.
              </p>
            </div>
          </div>

          <div className="feature-card feature-card-9 col-span-2 flex-row">
            <svg
              className="feature-icon-svg"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            <div className="feature-content">
              <h3 className="title-md">Built-in Viewers</h3>
              <p className="body-sm feature-body">
                Open images, PDFs, audio tracks, ZIP/JAR archives, and text files right inside My File.
              </p>
            </div>
          </div>

          <div className="feature-card feature-card-13">
            <svg
              className="feature-icon-svg"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 6h18" />
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
            </svg>
            <div className="feature-content">
              <h3 className="title-md">Recycle Bin</h3>
              <p className="body-sm feature-body">
                Safely recover accidentally deleted files with optional recycle confirmation.
              </p>
            </div>
          </div>

          <div className="feature-card feature-card-14 col-span-3 flex-row">
            <svg
              className="feature-icon-svg"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
            <div className="feature-content">
              <h3 className="title-md">Customizable Interface</h3>
              <p className="body-sm feature-body">
                Customize home screen layout, folder icons, and app icons to match your workflow.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="faq">
        <div className="faq-header">
          <p className="caption" style={{ color: "var(--muted)", marginBottom: "var(--space-sm)" }}>
            Questions
          </p>
          <h2 className="display-md" style={{ color: "var(--ink)" }}>
            Straight answers
          </h2>
        </div>
        <div className="faq-list">
          <div className="faq-item">
            <div className="faq-question">
              <h3 className="title-sm">What is My File?</h3>
              <span className="faq-icon">+</span>
            </div>
            <div className="faq-answer">
              <p className="body-md">
                My File is an Android file manager designed to help you browse, organize, analyze,
                and manage your local, cloud, and network files.
              </p>
            </div>
          </div>

          <div className="faq-item">
            <div className="faq-question">
              <h3 className="title-sm">Where do I download the latest version?</h3>
              <span className="faq-icon">+</span>
            </div>
            <div className="faq-answer">
              <p className="body-md">
                My File is distributed through GitHub Releases. Tap any Download APK button above
                to download the latest published APK.
              </p>
            </div>
          </div>

          <div className="faq-item">
            <div className="faq-question">
              <h3 className="title-sm">Which cloud and network services are supported?</h3>
              <span className="faq-icon">+</span>
            </div>
            <div className="faq-answer">
              <p className="body-md">
                My File supports Google Drive, Dropbox, OneDrive, Box, Nextcloud, pCloud, and
                Yandex, plus SMB, FTP, SFTP, WebDAV, and local network access.
              </p>
            </div>
          </div>

          <div className="faq-item">
            <div className="faq-question">
              <h3 className="title-sm">What Android version do I need?</h3>
              <span className="faq-icon">+</span>
            </div>
            <div className="faq-answer">
              <p className="body-md">
                My File runs on Android 5.0 (Lollipop) and above.
              </p>
            </div>
          </div>

          <div className="faq-item">
            <div className="faq-question">
              <h3 className="title-sm">What file types can I open inside the app?</h3>
              <span className="faq-icon">+</span>
            </div>
            <div className="faq-answer">
              <p className="body-md">
                My File includes built-in viewers for images, audio files, PDFs, text files,
                ZIP/JAR archives, and APK/Split APK packages.
              </p>
            </div>
          </div>

          <div className="faq-item">
            <div className="faq-question">
              <h3 className="title-sm">Where can I view the source code?</h3>
              <span className="faq-icon">+</span>
            </div>
            <div className="faq-answer">
              <p className="body-md">
                Visit github.com/ikykalok/File-Website-And-APK to inspect the repository, track
                releases, or report issues.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col-left">
              <div className="footer-logo display-font">
                <img src="/assets/my-file-logo.png" alt="My File Logo" />
                My File
              </div>
              <div
                className="footer-disclaimer caption"
                style={{ marginTop: "16px", color: "var(--muted)", maxWidth: "280px", lineHeight: "1.4" }}
              >
                My File is a smart Android file manager for local storage, cloud drives, and
                network file access.
              </div>
              <div className="caption" style={{ marginTop: "12px", color: "var(--muted)" }}>
                &copy; {new Date().getFullYear()} My File. All rights reserved.
              </div>
            </div>
            <div className="footer-col-right">
              <div className="footer-column">
                <div className="footer-column-title display-font">Links</div>
                <a href="/privacy" className="footer-link">
                  Privacy Policy
                </a>
                <a href="/terms" className="footer-link">
                  Terms &amp; Conditions
                </a>
                <a
                  href={GITHUB_RELEASES_URL}
                  className="footer-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub Releases
                </a>
                <a
                  href={GITHUB_REPO_URL}
                  className="footer-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Source Code
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <div id="toast-feedback" className="toast-feedback" role="status" aria-live="polite" />
    </div>
  );
}
