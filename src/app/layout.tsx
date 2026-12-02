import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My File – A calmer way to manage files",
  description:
    "Meet the beautifully simple file manager that brings your device, cloud and network storage together—fast, private and refreshingly organized.",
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
    title: "My File – A calmer way to manage files",
    description:
      "Meet the beautifully simple file manager that brings your device, cloud and network storage together—fast, private and refreshingly organized.",
    type: "website",
    images: [
      {
        url: "/assets/my-file-logo.png",
        alt: "My File Logo",
      },
    ],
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
        <meta name="google-site-verification" content="BQG2E0gZRTYryhlahERNnxLeAIhrwHBfakrwGf5gavo" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" type="image/png" href="/assets/my-file-logo.png" />
      </head>
      <body>{children}</body>
    </html>
  );
}
