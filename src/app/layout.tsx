import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My File – Smart Android File Manager",
  description:
    "Discover My File, an Android file manager designed to help you browse, organize, analyze, and manage your local, cloud, and network files with ease.",
  keywords: [
    "My File",
    "File Manager",
    "Android File Manager",
    "Storage Analyzer",
    "Cloud Storage",
    "FTP",
    "SMB",
    "APK",
  ],
  authors: [{ name: "ikykalok" }],
  icons: {
    icon: "/assets/my-file-logo.png",
  },
  openGraph: {
    title: "My File – Smart Android File Manager",
    description:
      "Discover My File, an Android file manager designed to help you browse, organize, analyze, and manage your local, cloud, and network files with ease.",
    type: "website",
    images: [
      {
        url: "/assets/my-file-logo.png",
        alt: "My File - Smart Android File Manager Logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "My File – Smart Android File Manager",
    description:
      "Discover My File, an Android file manager designed to help you browse, organize, analyze, and manage your files with ease.",
    images: ["/assets/my-file-logo.png"],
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Unbounded:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" type="image/png" href="/assets/my-file-logo.png" />
      </head>
      <body>{children}</body>
    </html>
  );
}
