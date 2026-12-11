export const GITHUB_REPO = "ikykalok/File-App";
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_REPO}`;
export const GITHUB_RELEASES_URL = `${GITHUB_REPO_URL}/releases`;
export const GITHUB_LATEST_RELEASE_FALLBACK = GITHUB_RELEASES_URL;

export const WEBSITE_REPO = "ikykalok/File-Website";
export const WEBSITE_REPO_URL = `https://github.com/${WEBSITE_REPO}`;

export interface GitHubAsset {
  name: string;
  browser_download_url: string;
  download_count: number;
  size: number;
}

export interface GitHubRelease {
  tag_name: string;
  name: string;
  draft: boolean;
  prerelease: boolean;
  published_at: string;
  html_url: string;
  body?: string;
  assets: GitHubAsset[];
}

export interface ReleaseStats {
  stars: number | null;
  totalApkDownloads: number | null;
  latestVersion: string | null;
  latestReleaseDate: string | null;
  publishedReleasesCount: number | null;
  apkDownloadUrl: string;
  fileName?: string | null;
  fileSize?: string | null;
  releasePageUrl?: string;
}

export function formatFileSize(bytes?: number | null): string | null {
  if (typeof bytes !== "number" || !Number.isFinite(bytes) || bytes <= 0) return null;
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  const kb = bytes / 1024;
  return `${Math.round(kb)} KB`;
}

export function selectApkAsset(assets: GitHubAsset[] = []): GitHubAsset | undefined {
  const apkAssets = assets.filter((a) => a.name.toLowerCase().endsWith(".apk"));
  if (apkAssets.length === 0) return undefined;
  return apkAssets.find((a) => !a.name.toLowerCase().includes("debug")) || apkAssets[0];
}

const SESSION_CACHE_KEY = "myfile_file_app_release_v1";
const CACHE_TTL_MS = 5 * 60 * 1000;

let cachedStats: ReleaseStats | null = null;
let cachedAt = 0;
let inFlightPromise: Promise<ReleaseStats> | null = null;

function readSessionCache(): ReleaseStats | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(SESSION_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { ts: number; data: ReleaseStats };
    if (Date.now() - parsed.ts < CACHE_TTL_MS && parsed.data) {
      return parsed.data;
    }
  } catch {
    // Ignore storage errors
  }
  return null;
}

function writeSessionCache(data: ReleaseStats): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(
      SESSION_CACHE_KEY,
      JSON.stringify({ ts: Date.now(), data })
    );
  } catch {
    // Ignore storage errors
  }
}

export async function fetchGitHubReleaseStats(): Promise<ReleaseStats> {
  if (cachedStats && Date.now() - cachedAt < CACHE_TTL_MS) {
    return cachedStats;
  }
  const sessionHit = readSessionCache();
  if (sessionHit) {
    cachedStats = sessionHit;
    cachedAt = Date.now();
    return sessionHit;
  }
  if (inFlightPromise) {
    return inFlightPromise;
  }

  inFlightPromise = (async () => {
    const result: ReleaseStats = {
      stars: null,
      totalApkDownloads: null,
      latestVersion: null,
      latestReleaseDate: null,
      publishedReleasesCount: null,
      apkDownloadUrl: GITHUB_LATEST_RELEASE_FALLBACK,
      fileName: null,
      fileSize: null,
      releasePageUrl: GITHUB_RELEASES_URL,
    };

    try {
      const [repoRes, latestRes, releasesRes] = await Promise.all([
        fetch(`https://api.github.com/repos/${GITHUB_REPO}`, {
          headers: { Accept: "application/vnd.github+json" },
        }).catch(() => null),
        fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`, {
          headers: { Accept: "application/vnd.github+json" },
        }).catch(() => null),
        fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases?per_page=5`, {
          headers: { Accept: "application/vnd.github+json" },
        }).catch(() => null),
      ]);

      if (repoRes && repoRes.ok) {
        const repoData = await repoRes.json();
        if (typeof repoData.stargazers_count === "number") {
          result.stars = repoData.stargazers_count;
        }
      }

      if (latestRes && latestRes.ok) {
        const latestData: GitHubRelease = await latestRes.json();
        if (!latestData.draft && !latestData.prerelease) {
          result.latestVersion = latestData.tag_name || latestData.name || null;
          result.latestReleaseDate = latestData.published_at || null;
          result.releasePageUrl = latestData.html_url || GITHUB_RELEASES_URL;
          const apkAsset = selectApkAsset(latestData.assets);
          if (apkAsset?.browser_download_url) {
            result.apkDownloadUrl = apkAsset.browser_download_url;
            result.fileName = apkAsset.name;
            result.fileSize = formatFileSize(apkAsset.size);
          } else if (latestData.html_url) {
            result.apkDownloadUrl = latestData.html_url;
          }
        }
      }

      if (releasesRes && releasesRes.ok) {
        const releasesData: GitHubRelease[] = await releasesRes.json();
        if (Array.isArray(releasesData)) {
          const published = releasesData.filter((r) => !r.draft);
          result.publishedReleasesCount = published.length;

          let apkDownloads = 0;
          for (const rel of published) {
            for (const asset of rel.assets || []) {
              if (asset.name.toLowerCase().endsWith(".apk")) {
                apkDownloads += asset.download_count || 0;
              }
            }
          }
          result.totalApkDownloads = apkDownloads;

          if (result.apkDownloadUrl === GITHUB_LATEST_RELEASE_FALLBACK && published.length > 0) {
            const latestPub = published[0];
            result.latestVersion = result.latestVersion || latestPub.tag_name || latestPub.name || null;
            result.latestReleaseDate = result.latestReleaseDate || latestPub.published_at || null;
            result.releasePageUrl = latestPub.html_url || GITHUB_RELEASES_URL;
            const apkAsset = selectApkAsset(latestPub.assets);
            if (apkAsset?.browser_download_url) {
              result.apkDownloadUrl = apkAsset.browser_download_url;
              result.fileName = apkAsset.name;
              result.fileSize = formatFileSize(apkAsset.size);
            } else if (latestPub.html_url) {
              result.apkDownloadUrl = latestPub.html_url;
            }
          }
        }
      }
    } catch {
      // Silently fall back to GITHUB_RELEASES_URL when File-App has no releases yet
    }

    cachedStats = result;
    cachedAt = Date.now();
    writeSessionCache(result);
    inFlightPromise = null;
    return result;
  })();

  return inFlightPromise;
}
