export const GITHUB_REPO = "ikykalok/File-Website-And-APK";
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_REPO}`;
export const GITHUB_RELEASES_URL = `${GITHUB_REPO_URL}/releases`;
export const GITHUB_LATEST_RELEASE_FALLBACK = `${GITHUB_REPO_URL}/releases/latest`;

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
}

export function selectApkAsset(assets: GitHubAsset[] = []): GitHubAsset | undefined {
  const apkAssets = assets.filter((a) => a.name.toLowerCase().endsWith(".apk"));
  if (apkAssets.length === 0) return undefined;
  // Prefer release/universal APK if multiple exist, otherwise first .apk
  return (
    apkAssets.find((a) => !a.name.toLowerCase().includes("debug")) || apkAssets[0]
  );
}

let cachedStats: ReleaseStats | null = null;
let cachedAt = 0;
let inFlightPromise: Promise<ReleaseStats> | null = null;
const CACHE_TTL_MS = 5 * 60 * 1000;

export async function fetchGitHubReleaseStats(): Promise<ReleaseStats> {
  if (cachedStats && Date.now() - cachedAt < CACHE_TTL_MS) {
    return cachedStats;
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
    };

    try {
      const [repoRes, latestRes, releasesRes] = await Promise.all([
        fetch(`https://api.github.com/repos/${GITHUB_REPO}`, {
          headers: { Accept: "application/vnd.github+json" },
          next: { revalidate: 300 },
        }),
        fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`, {
          headers: { Accept: "application/vnd.github+json" },
          next: { revalidate: 300 },
        }),
        fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases?per_page=100`, {
          headers: { Accept: "application/vnd.github+json" },
          next: { revalidate: 300 },
        }),
      ]);

      if (repoRes.ok) {
        const repoData = await repoRes.json();
        if (typeof repoData.stargazers_count === "number") {
          result.stars = repoData.stargazers_count;
        }
      }

      if (latestRes.ok) {
        const latestData: GitHubRelease = await latestRes.json();
        if (!latestData.draft && !latestData.prerelease) {
          result.latestVersion = latestData.tag_name || latestData.name || null;
          result.latestReleaseDate = latestData.published_at || null;
          const apkAsset = selectApkAsset(latestData.assets);
          if (apkAsset?.browser_download_url) {
            result.apkDownloadUrl = apkAsset.browser_download_url;
          } else if (latestData.html_url) {
            result.apkDownloadUrl = latestData.html_url;
          }
        }
      }

      if (releasesRes.ok) {
        const releasesData: GitHubRelease[] = await releasesRes.json();
        const published = releasesData.filter((r) => !r.draft && !r.prerelease);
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
          const apkAsset = selectApkAsset(latestPub.assets);
          if (apkAsset?.browser_download_url) {
            result.apkDownloadUrl = apkAsset.browser_download_url;
          }
        }
      }
    } catch (err) {
      console.warn("Could not fetch GitHub release stats:", err);
    }

    cachedStats = result;
    cachedAt = Date.now();
    inFlightPromise = null;
    return result;
  })();

  return inFlightPromise;
}
