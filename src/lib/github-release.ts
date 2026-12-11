export const APP_GITHUB_REPO = "ikykalok/File-App";
export const APP_GITHUB_REPO_URL = `https://github.com/${APP_GITHUB_REPO}`;
export const APP_RELEASES_URL = `${APP_GITHUB_REPO_URL}/releases`;

export const WEBSITE_GITHUB_REPO = "ikykalok/File-Website";
export const WEBSITE_GITHUB_REPO_URL = `https://github.com/${WEBSITE_GITHUB_REPO}`;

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

export interface LatestApkRelease {
  hasApk: boolean;
  version: string | null;
  downloadUrl: string;
  releasePageUrl: string;
  fileName: string | null;
  fileSizeLabel: string | null;
  publishedAt: string | null;
  stars: number | null;
  totalApkDownloads: number | null;
  publishedReleasesCount: number | null;
}

export const DEFAULT_APK_RELEASE: LatestApkRelease = {
  hasApk: false,
  version: null,
  downloadUrl: APP_RELEASES_URL,
  releasePageUrl: APP_RELEASES_URL,
  fileName: null,
  fileSizeLabel: null,
  publishedAt: null,
  stars: null,
  totalApkDownloads: null,
  publishedReleasesCount: null,
};

export function selectApkAsset(assets: GitHubAsset[] = []): GitHubAsset | undefined {
  const apkAssets = assets.filter((a) => a.name.toLowerCase().endsWith(".apk"));
  if (apkAssets.length === 0) return undefined;
  return (
    apkAssets.find((a) => {
      const lower = a.name.toLowerCase();
      return !lower.includes("debug") && (lower.includes("universal") || lower.includes("release"));
    }) ||
    apkAssets.find((a) => !a.name.toLowerCase().includes("debug")) ||
    apkAssets[0]
  );
}

export function formatBytes(bytes?: number | null): string | null {
  if (!bytes || bytes <= 0) return null;
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  const kb = bytes / 1024;
  return `${Math.round(kb)} KB`;
}

const GITHUB_HEADERS = {
  Accept: "application/vnd.github+json",
};

export async function getLatestApkRelease(): Promise<LatestApkRelease> {
  const result: LatestApkRelease = { ...DEFAULT_APK_RELEASE };

  try {
    const [repoRes, latestRes, releasesRes] = await Promise.all([
      fetch(`https://api.github.com/repos/${APP_GITHUB_REPO}`, {
        headers: GITHUB_HEADERS,
        next: { revalidate: 300 },
      }),
      fetch(`https://api.github.com/repos/${APP_GITHUB_REPO}/releases/latest`, {
        headers: GITHUB_HEADERS,
        next: { revalidate: 300 },
      }),
      fetch(`https://api.github.com/repos/${APP_GITHUB_REPO}/releases?per_page=10`, {
        headers: GITHUB_HEADERS,
        next: { revalidate: 300 },
      }),
    ]);

    if (repoRes.ok) {
      const repoData = await repoRes.json();
      if (typeof repoData?.stargazers_count === "number") {
        result.stars = repoData.stargazers_count;
      }
    }

    let chosenRelease: GitHubRelease | null = null;
    let chosenAsset: GitHubAsset | undefined;

    if (latestRes.ok) {
      const latestData: GitHubRelease = await latestRes.json();
      if (!latestData.draft) {
        const asset = selectApkAsset(latestData.assets);
        if (asset?.browser_download_url) {
          chosenRelease = latestData;
          chosenAsset = asset;
        }
      }
    }

    if (releasesRes.ok) {
      const releasesData: GitHubRelease[] = await releasesRes.json();
      if (Array.isArray(releasesData)) {
        const nonDrafts = releasesData.filter((r) => !r.draft);
        result.publishedReleasesCount = nonDrafts.length;

        let totalDownloads = 0;
        for (const rel of nonDrafts) {
          for (const asset of rel.assets || []) {
            if (asset.name.toLowerCase().endsWith(".apk")) {
              totalDownloads += asset.download_count || 0;
            }
          }
        }
        result.totalApkDownloads = totalDownloads;

        if (!chosenAsset && nonDrafts.length > 0) {
          const withApk = nonDrafts.find((r) => Boolean(selectApkAsset(r.assets)));
          if (withApk) {
            chosenRelease = withApk;
            chosenAsset = selectApkAsset(withApk.assets);
          } else {
            chosenRelease = nonDrafts[0];
          }
        }
      }
    }

    if (chosenRelease) {
      result.version = chosenRelease.tag_name || chosenRelease.name || null;
      result.publishedAt = chosenRelease.published_at || null;
      result.releasePageUrl = chosenRelease.html_url || APP_RELEASES_URL;

      if (chosenAsset?.browser_download_url) {
        result.hasApk = true;
        result.downloadUrl = chosenAsset.browser_download_url;
        result.fileName = chosenAsset.name;
        result.fileSizeLabel = formatBytes(chosenAsset.size);
      } else {
        result.downloadUrl = result.releasePageUrl;
      }
    }
  } catch {
    // Graceful fallback when offline, 404 (no releases yet), or rate-limited
  }

  return result;
}

export async function fetchClientLatestApkRelease(): Promise<LatestApkRelease> {
  try {
    const res = await fetch("/api/latest-release", { cache: "no-store" });
    if (res.ok) {
      return (await res.json()) as LatestApkRelease;
    }
  } catch {
    // Ignore client network errors and return fallback
  }
  return { ...DEFAULT_APK_RELEASE };
}
