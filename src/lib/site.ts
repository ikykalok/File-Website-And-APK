export const SITE_URL = "https://myfile-app.vercel.app";
export const SITE_NAME = "My File";
export const SITE_TITLE = "My File: Free Offline Android File Manager & Storage App";
export const SITE_DESCRIPTION =
  "Download My File APK for Android. A free, offline-first, ad-free file manager with storage analysis, built-in viewers, Recycle Bin, and cloud/SMB access.";
export const SITE_LOGO_PATH = "/assets/my-file-logo.png?v=2";
export const SITE_LOGO_URL = `${SITE_URL}${SITE_LOGO_PATH}`;

export const DEVELOPER = {
  name: "Alok",
  alternateName: "ikykalok",
  githubUrl: "https://github.com/ikykalok",
  appRepoUrl: "https://github.com/ikykalok/File-App",
  appReleasesUrl: "https://github.com/ikykalok/File-App/releases",
  websiteRepoUrl: "https://github.com/ikykalok/File-Website",
  instagramUrl: "https://www.instagram.com/itsalok",
  buyMeACoffeeUrl: "https://buymeacoffee.com/ikyk",
} as const;

export const HOME_FAQS: ReadonlyArray<{ question: string; answer: string }> = [
  {
    question: "What is My File?",
    answer:
      "My File is a free, offline-first, ad-free Android file manager built by independent developer Alok. It lets you browse, organize, search, and analyze internal storage, SD cards, 7 cloud drives, and local network servers from one fast workspace.",
  },
  {
    question: "Where do I download the latest My File APK?",
    answer:
      "Tap any Download button on this website to get the latest signed APK directly from the official ikykalok/File-App GitHub Releases page. You can also inspect release notes and version history on GitHub before installing.",
  },
  {
    question: "Which cloud drives and network protocols are supported?",
    answer:
      "My File connects directly to 7 cloud storage providers—Google Drive, Dropbox, OneDrive, Box, Nextcloud, pCloud, and Yandex—and supports 4 local and remote network protocols: SMB, FTP, SFTP, and WebDAV, without routing files through third-party servers.",
  },
  {
    question: "What Android version do I need to run My File?",
    answer:
      "My File supports Android 5.0 (Lollipop, API 21) and newer, including Android 14 and Android 15 devices. It works on phones, tablets, and devices with expandable microSD storage without requiring root access.",
  },
  {
    question: "What file types can I open inside My File?",
    answer:
      "My File includes 6 built-in offline viewers and tools for images, audio tracks, PDF documents, plain text and code files, ZIP/JAR archives, and APK or Split APK packages, so you rarely need extra apps to preview files.",
  },
  {
    question: "Can I recover deleted files in My File?",
    answer:
      "Yes. My File includes a built-in Recycle Bin with optional delete confirmation. When you move unwanted files to the Recycle Bin instead of permanently deleting them, you can preview and restore any item before emptying the bin.",
  },
];
