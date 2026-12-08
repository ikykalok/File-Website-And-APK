import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-dm-sans",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-manrope",
});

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
    icon: "/assets/my-file-logo.png?v=2",
    apple: "/apple-touch-icon.png?v=2",
  },
  openGraph: {
    title: "My File – A calmer way to manage files",
    description:
      "Meet the beautifully simple file manager that brings your device, cloud and network storage together—fast, private and refreshingly organized.",
    type: "website",
    images: [
      {
        url: "/assets/my-file-logo.png?v=2",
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
    <html lang="en" className={`${dmSans.variable} ${manrope.variable}`}>
      <head>
        <meta name="google-site-verification" content="BQG2E0gZRTYryhlahERNnxLeAIhrwHBfakrwGf5gavo" />
        <link rel="icon" type="image/png" href="/assets/my-file-logo.png?v=2" />
      </head>
      <body>{children}</body>
    </html>
  );
}
