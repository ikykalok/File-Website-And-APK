import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — My File Offline Android File Manager",
  description:
    "Read the My File Privacy Policy. Learn how Android storage permissions, local files, cloud integrations, and app preferences are handled on your device.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Policy — My File Offline Android File Manager",
    description:
      "Learn how My File handles Android device storage permissions, cloud integrations, and local preferences.",
    url: "/privacy",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Privacy Policy — My File Android File Manager",
    description:
      "Learn how My File handles Android device storage permissions, cloud integrations, and local preferences.",
  },
};

export default function PrivacyPage() {
  return (
    <main className="section" style={{ maxWidth: "820px", paddingBlock: "64px 96px" }}>
      <div style={{ marginBottom: "32px" }}>
        <Link
          href="/"
          className="pill-btn pill-btn-outline pill-btn-sm"
          style={{ display: "inline-flex", textDecoration: "none" }}
        >
          &larr; Back to My File
        </Link>
      </div>

      <article style={{ display: "flex", flexDirection: "column", gap: "20px", lineHeight: 1.7 }}>
        <div className="editorial-pill-tag" style={{ marginBottom: "0", alignSelf: "flex-start" }}>
          Legal Documentation
        </div>
        <h1 style={{ fontSize: "clamp(34px, 4.5vw, 48px)", fontWeight: 300, letterSpacing: "-0.03em", marginBottom: "4px" }}>
          Privacy Policy
        </h1>
        <p style={{ color: "var(--muted)", fontSize: "14px", margin: 0 }}>
          Last Updated: December 2, 2026
        </p>

        <h2>1. Introduction and Application Description</h2>
        <p>
          This Privacy Policy governs your use of the <strong>My File</strong> mobile application
          (&ldquo;Application&rdquo;) for Android devices, published by <strong>My File</strong>.
          My File is an Android file manager designed to help you browse, organize, analyze, and
          manage files across internal storage, external SD cards, local networks, and supported
          cloud storage providers.
        </p>

        <h2>2. What Information Does the Application Obtain?</h2>
        <h3>User Provided Information</h3>
        <p>
          My File does not require account registration to manage local files. If you choose to
          connect a cloud storage account or configure a remote network server (such as SMB, FTP,
          SFTP, or WebDAV), you provide the necessary authorization or server credentials directly
          to connect to those services.
        </p>

        <h3>Files on Shared Device Storage</h3>
        <p>
          My File accesses files and folders on your device&apos;s internal storage and external SD
          card (using Android storage permissions such as <code>MANAGE_EXTERNAL_STORAGE</code>,{" "}
          <code>READ_EXTERNAL_STORAGE</code>, and <code>WRITE_EXTERNAL_STORAGE</code>) solely to
          perform file-management operations you initiate—such as browsing, copying, moving,
          renaming, deleting, analyzing storage, and opening files in built-in viewers. Your local
          files are not uploaded to any My File server.
        </p>

        <h3>Cloud Service User Data</h3>
        <p>
          If you link a supported cloud provider (such as Google Drive, Dropbox, OneDrive, Box,
          Nextcloud, pCloud, or Yandex), My File communicates directly with that provider&apos;s
          API using your authorization to list, download, upload, or manage your cloud files at your
          request.
        </p>

        <h3>Automatically Collected Information</h3>
        <p>
          The Application&apos;s Android manifest includes configuration for Google Mobile Ads SDK
          (<code>com.google.android.gms.ads.APPLICATION_ID</code> and advertising ID permissions).
          Firebase Analytics collection is explicitly disabled in the manifest (
          <code>firebase_analytics_collection_enabled=false</code>). App preferences, folder
          customizations, and Recycle Bin settings are stored locally on your device.
        </p>

        <h2>3. Does the Application Collect Precise Real-Time Location Information?</h2>
        <p>
          No. My File does not collect precise real-time GPS location information from your mobile
          device.
        </p>

        <h2>4. How Is Your Information Used and Why?</h2>
        <ul>
          <li>To provide core file browsing, organization, search, and storage analysis features.</li>
          <li>To manage installed apps and split APK packages when you use the Apps Manager.</li>
          <li>To connect to cloud drives or remote/local network servers that you explicitly configure.</li>
          <li>To store your local app preferences and Recycle Bin settings on your device.</li>
        </ul>

        <h2>5. Do Third Parties See and/or Have Access to Information?</h2>
        <p>
          My File does not sell your personal data. Information is only shared with third-party
          services when you choose to connect a cloud storage provider (subject to that
          provider&apos;s privacy policy) or where third-party SDKs (such as Google Mobile Ads)
          operate according to their own privacy policies.
        </p>

        <h2>6. Automatic Data Collection and Advertising</h2>
        <p>
          The Application includes Google Mobile Ads SDK configuration in its Android manifest.
          Third-party ad networks may collect device identifiers or advertising IDs in accordance
          with Google&apos;s Privacy Policy. You can reset or limit ad personalization in your
          Android device settings.
        </p>

        <h2>7. What Are My Choices With My Personal Information?</h2>
        <ul>
          <li>
            <strong>Permissions:</strong> You can grant or revoke storage, package-query, or
            network permissions at any time in Android Settings.
          </li>
          <li>
            <strong>Cloud &amp; Remote Accounts:</strong> You can disconnect any linked cloud
            account or remove saved network locations inside the app.
          </li>
          <li>
            <strong>Uninstall:</strong> Uninstalling My File removes all locally stored app
            preferences from your device.
          </li>
        </ul>

        <h2>8. For Residents in the EU (GDPR)</h2>
        <p>
          If you are located in the European Economic Area (EEA), you may request information about
          applicable personal data handling or ask questions by contacting us via our official
          GitHub repository.
        </p>

        <h2>9. For Residents of California (CCPA/CPRA)</h2>
        <p>
          My File does not sell personal information. California residents may contact us via our
          official GitHub repository for any privacy-related inquiries.
        </p>

        <h2>10. Data Retention Policy</h2>
        <p>
          Local app preferences and Recycle Bin items remain on your device until you clear them or
          uninstall the Application.
        </p>

        <h2>11. Children</h2>
        <p>
          My File is not directed at children under 13, and we do not knowingly collect personal
          information from children under 13.
        </p>

        <h2>12. Security</h2>
        <p>
          We value your trust and strive to use standard Android security practices. However, no
          method of electronic storage or network transmission is 100% secure.
        </p>

        <h2>13. Changes</h2>
        <p>
          This Privacy Policy may be updated from time to time. Any changes will be reflected on
          this page with an updated &ldquo;Last Updated&rdquo; date.
        </p>

        <h2>14. Your Consent &amp; Contact</h2>
        <p>
          By using My File, you consent to this Privacy Policy. For questions or requests, please
          visit{" "}
          <a
            href="https://github.com/ikykalok/File-App"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--moss)", textDecoration: "underline", fontWeight: 600 }}
          >
            github.com/ikykalok/File-App
          </a>
          .
        </p>
      </article>
    </main>
  );
}
