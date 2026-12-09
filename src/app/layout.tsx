import type { Metadata } from "next";
import {
  DEVELOPER,
  SITE_DESCRIPTION,
  SITE_LOGO_PATH,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "My File",
    "Android File Manager",
    "Offline File Manager Android",
    "File Manager APK",
    "Android Storage Analyzer",
    "Cloud File Manager",
    "SMB FTP SFTP WebDAV Android",
    "Ad-Free File Explorer",
  ],
  authors: [{ name: DEVELOPER.name, url: DEVELOPER.githubUrl }],
  creator: DEVELOPER.name,
  publisher: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: SITE_LOGO_PATH,
    apple: "/apple-touch-icon.png?v=2",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: SITE_LOGO_PATH,
        width: 512,
        height: 512,
        alt: "My File Android File Manager App Icon",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SITE_LOGO_PATH],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="google-site-verification"
          content="BQG2E0gZRTYryhlahERNnxLeAIhrwHBfakrwGf5gavo"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap"
        />
        <link rel="preload" as="image" href={SITE_LOGO_PATH} />
        <link rel="icon" type="image/png" href={SITE_LOGO_PATH} />
      </head>
      <body>{children}</body>
    </html>
  );
}
