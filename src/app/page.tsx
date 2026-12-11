import { HomeClient } from "@/components/HomeClient";
import { getLatestApkRelease } from "@/lib/github-release";
import {
  DEVELOPER,
  HOME_FAQS,
  SITE_DESCRIPTION,
  SITE_LOGO_URL,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

export const revalidate = 300;

export default async function HomePage() {
  const initialRelease = await getLatestApkRelease();

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en-US",
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: DEVELOPER.name,
        alternateName: DEVELOPER.alternateName,
        url: SITE_URL,
        sameAs: [
          DEVELOPER.githubUrl,
          DEVELOPER.appRepoUrl,
          DEVELOPER.websiteRepoUrl,
          DEVELOPER.instagramUrl,
        ],
      },
      {
        "@type": ["SoftwareApplication", "MobileApplication"],
        "@id": `${SITE_URL}/#app`,
        name: SITE_NAME,
        operatingSystem: "Android 5.0+",
        applicationCategory: "UtilitiesApplication",
        description: SITE_DESCRIPTION,
        url: SITE_URL,
        downloadUrl: initialRelease.downloadUrl,
        installUrl: initialRelease.downloadUrl,
        ...(initialRelease.version ? { softwareVersion: initialRelease.version } : {}),
        image: SITE_LOGO_URL,
        screenshot: `${SITE_URL}/assets/screenshots/18003.png`,
        author: { "@id": `${SITE_URL}/#person` },
        publisher: { "@id": `${SITE_URL}/#person` },
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
        featureList: [
          "Internal storage and SD card file management",
          "Visual Storage Analysis for large and duplicate files",
          "7 cloud drives: Google Drive, Dropbox, OneDrive, Box, Nextcloud, pCloud, Yandex",
          "4 network protocols: SMB, FTP, SFTP, WebDAV",
          "6 built-in offline viewers: Images, Audio, PDF, Text, ZIP/JAR, APK/Split APK",
          "Recycle Bin with restore and delete confirmation",
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: HOME_FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />
      <HomeClient initialRelease={initialRelease} />
    </>
  );
}
