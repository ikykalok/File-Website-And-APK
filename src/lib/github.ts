export {
  APP_GITHUB_REPO as GITHUB_REPO,
  APP_GITHUB_REPO_URL as GITHUB_REPO_URL,
  APP_RELEASES_URL as GITHUB_RELEASES_URL,
  APP_RELEASES_URL as GITHUB_LATEST_RELEASE_FALLBACK,
  WEBSITE_GITHUB_REPO,
  WEBSITE_GITHUB_REPO_URL,
  fetchClientLatestApkRelease,
  getLatestApkRelease,
  selectApkAsset,
  type GitHubAsset,
  type GitHubRelease,
  type LatestApkRelease,
} from "@/lib/github-release";
