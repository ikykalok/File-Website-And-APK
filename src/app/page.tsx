"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { AboutSupportSection } from "@/components/AboutSupportSection";

const InteractiveAppPreview = dynamic(
  () => import("@/components/InteractiveAppPreview").then((m) => m.InteractiveAppPreview),
  {
    ssr: false,
    loading: () => (
      <div
        className="phone-wrap"
        style={{
          height: "600px",
          background: "#FFF8EE",
          border: "1.5px solid #171512",
          borderRadius: "34px",
          display: "grid",
          placeItems: "center",
          fontWeight: 700,
          fontSize: "14px",
        }}
      >
        Loading interactive preview...
      </div>
    ),
  }
);
import {
  fetchGitHubReleaseStats,
  GITHUB_LATEST_RELEASE_FALLBACK,
  GITHUB_RELEASES_URL,
  GITHUB_REPO_URL,
  type ReleaseStats,
} from "@/lib/github";

type IconName =
  | "arrow"
  | "check"
  | "cloud"
  | "code"
  | "download"
  | "file"
  | "folder"
  | "github"
  | "grid"
  | "image"
  | "lock"
  | "menu"
  | "music"
  | "network"
  | "play"
  | "search"
  | "shield"
  | "sparkles"
  | "storage"
  | "trash"
  | "video"
  | "x"
  | "zap";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    cloud: (
      <path d="M17.5 19H7a5 5 0 1 1 1.8-9.7A6 6 0 0 1 20 12a3.5 3.5 0 0 1-2.5 7Z" />
    ),
    code: (
      <>
        <path d="m8 9-3 3 3 3" />
        <path d="m16 9 3 3-3 3" />
        <path d="m14 5-4 14" />
      </>
    ),
    download: (
      <>
        <path d="M12 3v12" />
        <path d="m7 10 5 5 5-5" />
        <path d="M5 21h14" />
      </>
    ),
    file: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
        <path d="M14 2v6h6" />
      </>
    ),
    folder: (
      <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
    ),
    github: (
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.3 4 5 5 0 0 0 19.1.5S18 0 15 1.9a13.4 13.4 0 0 0-7 0C5 0 3.9.5 3.9.5A5 5 0 0 0 3.7 4a5.4 5.4 0 0 0-1.5 3.7c0 5.3 3.5 6.5 6.8 6.9A4.8 4.8 0 0 0 8 18v4" />
    ),
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="7" rx="2" />
        <rect x="3" y="14" width="7" height="7" rx="2" />
        <rect x="14" y="14" width="7" height="7" rx="2" />
      </>
    ),
    image: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <circle cx="9" cy="9" r="2" />
        <path d="m21 15-5-5L5 21" />
      </>
    ),
    lock: (
      <>
        <rect x="4" y="10" width="16" height="11" rx="3" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16" />
        <path d="M4 12h16" />
        <path d="M4 17h16" />
      </>
    ),
    music: (
      <>
        <path d="M9 18V5l11-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="17" cy="16" r="3" />
      </>
    ),
    network: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="14" width="7" height="7" rx="2" />
        <path d="m10 10 4 4" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
    play: <path d="m8 5 11 7-11 7Z" />,
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    sparkles: (
      <>
        <path d="m12 3-1.2 3.1L8 7.5l2.8 1.4L12 12l1.2-3.1L16 7.5l-2.8-1.4Z" />
        <path d="m5 14-.8 2.2L2 17l2.2.8L5 20l.8-2.2L8 17l-2.2-.8Z" />
        <path d="m19 13-.6 1.4L17 15l1.4.6L19 17l.6-1.4L21 15l-1.4-.6Z" />
      </>
    ),
    storage: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
        <path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
      </>
    ),
    trash: (
      <>
        <path d="M4 7h16" />
        <path d="M10 11v6" />
        <path d="M14 11v6" />
        <path d="m6 7 1 14h10l1-14" />
        <path d="M9 7V4h6v3" />
      </>
    ),
    video: (
      <>
        <rect x="3" y="5" width="14" height="14" rx="3" />
        <path d="m17 10 4-2v8l-4-2" />
      </>
    ),
    x: (
      <>
        <path d="m6 6 12 12" />
        <path d="m18 6-12 12" />
      </>
    ),
    zap: <path d="M13 2 4 14h7l-1 8 9-12h-7Z" />,
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const features = [
  {
    icon: "folder" as IconName,
    title: "One place for every file",
    text: "Browse, move and organize local, SD card and cloud files without jumping between apps.",
    tone: "violet",
    wide: true,
  },
  {
    icon: "cloud" as IconName,
    title: "Your clouds, connected",
    text: "Bring Drive, Dropbox, OneDrive and WebDAV into one calm workspace.",
    tone: "blue",
  },
  {
    icon: "storage" as IconName,
    title: "See what takes space",
    text: "Beautiful visual insights help you find large, duplicate and forgotten files.",
    tone: "peach",
  },
  {
    icon: "network" as IconName,
    title: "Move files anywhere",
    text: "Fast transfers over SMB, FTP, SFTP and your local network.",
    tone: "mint",
  },
  {
    icon: "file" as IconName,
    title: "Open more. Do more.",
    text: "Preview images, PDFs, audio, video, text and archives right inside My File.",
    tone: "yellow",
    wide: true,
  },
  {
    icon: "shield" as IconName,
    title: "Private by design",
    text: "Your file activity stays on your device. No account, tracking or data resale.",
    tone: "pink",
  },
];

const faqs = [
  [
    "What is My File?",
    "My File is an Android file manager for browsing, organizing, analyzing, and managing local, cloud, and network files.",
  ],
  [
    "Where do I download the latest version?",
    "Tap any Download button on this page to get the latest published APK directly from GitHub Releases.",
  ],
  [
    "Which cloud and network services are supported?",
    "My File supports Google Drive, Dropbox, OneDrive, Box, Nextcloud, pCloud, and Yandex, plus SMB, FTP, SFTP, and WebDAV.",
  ],
  [
    "What Android version do I need?",
    "My File supports Android 5.0 (Lollipop, API 21) and above.",
  ],
  [
    "What file types can I open inside the app?",
    "My File includes built-in viewers for images, audio files, PDFs, text files, ZIP/JAR archives, and APK/Split APK packages.",
  ],
  [
    "Can I recover deleted files?",
    "Yes. My File includes a Recycle Bin with optional confirmation so you can restore accidentally deleted items.",
  ],
];

function Logo() {
  return (
    <a className="brand" href="#top" aria-label="My File home">
      <img
        src="/assets/my-file-logo.png?v=2"
        alt="My File"
        width={40}
        height={40}
        style={{
          width: "40px",
          height: "40px",
          objectFit: "contain",
          borderRadius: "12px",
          border: "1.5px solid #171512",
          flexShrink: 0,
        }}
      />
      <span>
        my<span>file</span>
      </span>
    </a>
  );
}

function AppScreen() {
  const items = [
    ["Images", "1,248 files", "image", "lavender"],
    ["Documents", "326 files", "file", "sky"],
    ["Music", "856 files", "music", "coral"],
    ["Videos", "94 files", "video", "mint"],
  ] as const;
  return (
    <div className="phone-wrap">
      <div className="phone-glow" />
      <div className="phone">
        <div className="phone-top">
          <span>9:41</span>
          <i />
          <span>•••</span>
        </div>
        <div className="app-head">
          <div>
            <small>Good morning</small>
            <strong>My files</strong>
          </div>
          <button aria-label="Search" type="button">
            <Icon name="search" size={17} />
          </button>
        </div>
        <div className="storage-card">
          <div className="storage-row">
            <span>Device storage</span>
            <strong>68%</strong>
          </div>
          <div className="storage-bar">
            <i />
          </div>
          <small>42.8 GB free of 128 GB</small>
        </div>
        <div className="file-grid">
          {items.map(([name, count, icon, color]) => (
            <div className="file-tile" key={name}>
              <span className={`mini-icon ${color}`}>
                <Icon name={icon} size={17} />
              </span>
              <strong>{name}</strong>
              <small>{count}</small>
            </div>
          ))}
        </div>
        <div className="recent-head">
          <strong>Recent files</strong>
          <span>View all</span>
        </div>
        <div className="recent-file">
          <span className="pdf">PDF</span>
          <div>
            <strong>Product brief.pdf</strong>
            <small>2.4 MB · Just now</small>
          </div>
          <b>•••</b>
        </div>
        <div className="recent-file">
          <span className="photo">
            <Icon name="image" size={16} />
          </span>
          <div>
            <strong>Summer memories</strong>
            <small>18 photos · Yesterday</small>
          </div>
          <b>•••</b>
        </div>
        <div className="app-tabs">
          <span className="active">
            <Icon name="grid" size={17} />
            Home
          </span>
          <span>
            <Icon name="folder" size={17} />
            Browse
          </span>
          <span>
            <Icon name="cloud" size={17} />
            Cloud
          </span>
        </div>
      </div>
      <div className="floating-card fc-one">
        <span>
          <Icon name="check" size={15} />
        </span>
        <div>
          <strong>All sorted</strong>
          <small>42 files organized</small>
        </div>
      </div>
      <div className="floating-card fc-two">
        <span>
          <Icon name="zap" size={15} />
        </span>
        <div>
          <strong>Space reclaimed</strong>
          <small>8.6 GB cleaned</small>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [stats, setStats] = useState<ReleaseStats>({
    stars: null,
    totalApkDownloads: null,
    latestVersion: null,
    latestReleaseDate: null,
    publishedReleasesCount: null,
    apkDownloadUrl: GITHUB_LATEST_RELEASE_FALLBACK,
  });

  useEffect(() => {
    let active = true;
    fetchGitHubReleaseStats().then((data) => {
      if (active) setStats(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const versionLabel = stats.latestVersion || "Latest Release";
  const dateLabel = stats.latestReleaseDate
    ? new Date(stats.latestReleaseDate).toLocaleDateString()
    : null;

  return (
    <main id="top">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="nav-shell">
        <nav>
          <Logo />
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            <a href="#features" onClick={() => setMenuOpen(false)}>
              Features
            </a>
            <a href="#experience" onClick={() => setMenuOpen(false)}>
              Experience
            </a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>
              FAQ
            </a>
            <Link href="/blog" onClick={() => setMenuOpen(false)}>
              Blog
            </Link>
            <a href="#open-source" onClick={() => setMenuOpen(false)}>
              Open source
            </a>
          </div>
          <div className="nav-actions">
            <a
              className="github-link"
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="github" size={18} />
              <span>GitHub</span>
            </a>
            <a
              className="button button-small"
              href={stats.apkDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get the app <Icon name="arrow" size={16} />
            </a>
          </div>
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            type="button"
          >
            <Icon name={menuOpen ? "x" : "menu"} />
          </button>
        </nav>
      </header>

      <section className="hero section">
        <div className="hero-copy">
          <div className="eyebrow">
            <Icon name="sparkles" size={15} /> A calmer way to manage files
          </div>
          <h1>
            Everything you need.
            <br />
            <span>Nothing in your way.</span>
          </h1>
          <p>
            Meet the beautifully simple file manager that brings your device, cloud and network
            storage together—fast, private and refreshingly organized.
          </p>
          <div className="hero-buttons">
            <a
              className="button"
              href={stats.apkDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="download" size={18} /> Download for Android
            </a>
            <a className="text-button" href="#experience">
              <span>
                <Icon name="play" size={16} />
              </span>{" "}
              See how it works
            </a>
          </div>
          <div className="hero-note">
            <span className="avatars">
              <i>M</i>
              <i>Y</i>
              <i>F</i>
            </span>
            <span>
              <strong>{versionLabel}</strong>
              {dateLabel ? ` · Released ${dateLabel}` : " · Direct GitHub APK"}
            </span>
          </div>
        </div>
        <div className="hero-visual" style={{ flexDirection: "column", alignItems: "center", gap: "12px" }}>
          <div style={{ textAlign: "center" }}>
            <span className="section-label" style={{ marginBottom: "4px" }}>
              Try My File
            </span>
            <p style={{ fontSize: "12px", color: "var(--muted)", margin: 0 }}>
              Explore the My File experience right here. No installation required.
            </p>
          </div>
          <InteractiveAppPreview />
        </div>
      </section>

      <section className="trust-strip">
        <div>
          <strong>{stats.stars !== null ? stats.stars.toLocaleString() : "—"}</strong>
          <span>GitHub stars</span>
        </div>
        <i />
        <div>
          <strong>
            {stats.totalApkDownloads !== null ? stats.totalApkDownloads.toLocaleString() : "—"}
          </strong>
          <span>APK downloads</span>
        </div>
        <i />
        <div>
          <strong>{versionLabel}</strong>
          <span>Latest version</span>
        </div>
        <i />
        <div>
          <strong>
            {stats.publishedReleasesCount !== null ? stats.publishedReleasesCount : "—"}
          </strong>
          <span>Published releases</span>
        </div>
      </section>

      <section className="section intro" id="features">
        <div className="section-label">Built around you</div>
        <div className="section-heading">
          <h2>
            File management,
            <br />
            finally made <em>delightful.</em>
          </h2>
          <p>
            Powerful enough for every workflow. Thoughtful enough to disappear when you just want to
            find a file.
          </p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article
              className={`feature-card ${feature.tone} ${feature.wide ? "wide" : ""}`}
              key={feature.title}
            >
              <div className="feature-icon">
                <Icon name={feature.icon} size={25} />
              </div>
              <div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
              <span className="card-arrow">
                <Icon name="arrow" size={18} />
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-wrap" id="experience">
        <div className="section experience">
          <div className="experience-copy">
            <div className="section-label light">Effortless by default</div>
            <h2>
              From messy to
              <br />
              <span>meaningfully organized.</span>
            </h2>
            <p>
              My File surfaces what matters, groups what belongs together and helps you clear the
              clutter in a few calm taps.
            </p>
            <ul>
              <li>
                <span>
                  <Icon name="check" size={16} />
                </span>
                Smart categories, ready from day one
              </li>
              <li>
                <span>
                  <Icon name="check" size={16} />
                </span>
                Visual storage insights that make sense
              </li>
              <li>
                <span>
                  <Icon name="check" size={16} />
                </span>
                Lightning-fast search across every location
              </li>
            </ul>
            <a href={stats.apkDownloadUrl} target="_blank" rel="noopener noreferrer">
              Download latest APK <Icon name="arrow" size={17} />
            </a>
          </div>
          <div className="organize-panel">
            <div className="organize-head">
              <div>
                <small>Smart clean</small>
                <strong>Make room for what matters</strong>
              </div>
              <span>
                <Icon name="sparkles" size={19} />
              </span>
            </div>
            <div className="space-orbit">
              <div>
                <strong>8.6</strong>
                <small>GB ready to clear</small>
              </div>
            </div>
            <div className="clean-list">
              <div>
                <span className="clean-icon purple">
                  <Icon name="file" size={18} />
                </span>
                <p>
                  <strong>Duplicate files</strong>
                  <small>312 items</small>
                </p>
                <b>2.8 GB</b>
              </div>
              <div>
                <span className="clean-icon coral">
                  <Icon name="video" size={18} />
                </span>
                <p>
                  <strong>Large videos</strong>
                  <small>18 items</small>
                </p>
                <b>4.1 GB</b>
              </div>
              <div>
                <span className="clean-icon blue">
                  <Icon name="trash" size={18} />
                </span>
                <p>
                  <strong>Old downloads</strong>
                  <small>86 items</small>
                </p>
                <b>1.7 GB</b>
              </div>
            </div>
            <button type="button">
              Clean safely <Icon name="sparkles" size={16} />
            </button>
          </div>
        </div>
      </section>

      <section className="section open-source" id="open-source">
        <div className="source-card">
          <div className="source-copy">
            <span className="source-icon">
              <Icon name="code" size={25} />
            </span>
            <div className="section-label">Built in the open</div>
            <h2>
              Your files are personal.
              <br />
              Our code isn’t.
            </h2>
            <p>
              My File is transparent, community-shaped and open for everyone to inspect. No black
              boxes. No hidden tracking. Just software you can trust.
            </p>
            <div className="source-actions">
              <a
                className="button"
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="github" size={18} /> View on GitHub
              </a>
              <Link href="/privacy">
                Read our privacy promise <Icon name="arrow" size={16} />
              </Link>
            </div>
          </div>
          <div className="code-window">
            <div className="code-top">
              <i />
              <i />
              <i />
              <span>privacy.ts</span>
            </div>
            <pre>
              <span className="purple-code">const</span> myFile = {"{"}
              <br />
              {"  "}ads: <b>false</b>,
              <br />
              {"  "}tracking: <b>false</b>,
              <br />
              {"  "}dataSelling: <b>false</b>,
              <br />
              {"  "}yourFiles: <strong>&quot;always yours&quot;</strong>
              <br />
              {"}"};
            </pre>
            <div className="verified">
              <span>
                <Icon name="shield" size={20} />
              </span>
              <div>
                <strong>Privacy verified</strong>
                <small>Community-reviewed source</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section quote-section">
        <div className="quote-mark">“</div>
        <blockquote>
          It’s rare to find an app this capable that also feels this <em>thoughtful.</em> My files
          finally make sense.
        </blockquote>
        <div className="quote-person">
          <span>AK</span>
          <div>
            <strong>Arjun K.</strong>
            <small>Android power user</small>
          </div>
          <b>★★★★★</b>
        </div>
      </section>

      <section className="section faq" id="faq">
        <div className="faq-header">
          <div className="section-label">Questions</div>
          <h2>
            Straight <em>answers.</em>
          </h2>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => {
            const isOpen = openFaq === index;
            return (
              <div className={`faq-item ${isOpen ? "open" : ""}`} key={question}>
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                >
                  <span>{question}</span>
                  <span className="faq-icon">{isOpen ? "−" : "+"}</span>
                </button>
                <div className="faq-answer">
                  <p>{answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section download" id="download">
        <div className="download-card">
          <div className="download-orb orb-left" />
          <div className="download-orb orb-right" />
          <span className="download-logo" style={{ overflow: "hidden", padding: 0 }}>
            <img
              src="/assets/my-file-logo.png?v=2"
              alt="My File"
              width={60}
              height={60}
              loading="lazy"
              decoding="async"
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </span>
          <div className="section-label light">Make space for better</div>
          <h2>
            Your files deserve
            <br />a beautiful home.
          </h2>
          <p>Download My File and turn everyday file management into something effortless.</p>
          <a
            className="button button-white"
            href={stats.apkDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="download" size={18} /> Download free APK
          </a>
          <small>
            Android 5.0+ · {versionLabel}
            {dateLabel ? ` · ${dateLabel}` : ""}
          </small>
        </div>
      </section>

      <AboutSupportSection
        apkDownloadUrl={stats.apkDownloadUrl}
        latestVersion={stats.latestVersion}
      />

      <footer>
        <div className="footer-main">
          <div>
            <Logo />
            <p>
              A fast, private and beautifully simple
              <br />
              file manager for Android.
            </p>
          </div>
          <div className="footer-links">
            <div>
              <strong>Product</strong>
              <a href="#features">Features</a>
              <Link href="/blog">Blog</Link>
              <a href={stats.apkDownloadUrl} target="_blank" rel="noopener noreferrer">
                Download
              </a>
              <a href="#faq">FAQ</a>
            </div>
            <div>
              <strong>Project</strong>
              <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href={GITHUB_RELEASES_URL} target="_blank" rel="noopener noreferrer">
                Releases
              </a>
              <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">
                Contribute
              </a>
            </div>
            <div>
              <strong>Legal</strong>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} My File. Made with care for Android.</span>
          <span>Open source. Always yours.</span>
        </div>
      </footer>
    </main>
  );
}
