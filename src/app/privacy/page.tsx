import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - My File",
  description:
    "Learn how My File handles device storage permissions, cloud integrations, network access, and user data.",
};

export default function PrivacyPage() {
  return (
    <div className="doc-container">
      <a href="/" className="back-link">
        &larr; Back to My File
      </a>
      <h1 className="display-md">Privacy Policy</h1>
      <p>
        <strong>Your privacy matters.</strong> This Privacy Policy explains how My File accesses
        device storage, network connections, and optional cloud services.
      </p>

      <h2>1. Storage &amp; Device Permissions</h2>
      <p>
        My File requires storage permissions (such as{" "}
        <code>MANAGE_EXTERNAL_STORAGE</code>, <code>READ_EXTERNAL_STORAGE</code>, and{" "}
        <code>WRITE_EXTERNAL_STORAGE</code>) solely to browse, copy, move, rename, analyze, and
        delete files on your device.
      </p>
      <ul>
        <li>
          <strong>Installed Apps:</strong> <code>QUERY_ALL_PACKAGES</code> and{" "}
          <code>REQUEST_INSTALL_PACKAGES</code> are used for the Apps Manager and Split APK
          installer features.
        </li>
        <li>
          <strong>Local Preferences:</strong> App settings, folder customizations, and Recycle Bin
          preferences are stored locally on your device.
        </li>
      </ul>

      <h2>2. Cloud Storage Integrations</h2>
      <p>
        If you choose to connect a cloud storage provider (such as Google Drive, Dropbox, OneDrive,
        Box, Nextcloud, pCloud, or Yandex), My File authenticates directly with that provider using
        their official authorization flow. Your cloud files are accessed only at your request.
      </p>

      <h2>3. Network &amp; Remote Access</h2>
      <p>
        My File uses internet and Wi-Fi permissions to support cloud storage, remote protocols
        (SMB, FTP, SFTP, WebDAV), and local network file sharing (HTTP server).
      </p>

      <h2>4. Third-Party Services &amp; Analytics</h2>
      <p>
        My File includes Google Mobile Ads SDK configuration in its manifest. Firebase Analytics
        collection is disabled in the application configuration.
      </p>

      <h2>5. Your Control</h2>
      <ul>
        <li>You can revoke storage or network permissions at any time in Android Settings.</li>
        <li>You can disconnect any linked cloud or remote account within the app.</li>
        <li>Uninstalling My File removes all locally stored app preferences.</li>
      </ul>

      <h2>6. Contact &amp; Source Code</h2>
      <p>
        For questions, issues, or feedback, please visit{" "}
        <a
          href="https://github.com/ikykalok/File-Website-And-APK"
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: "underline" }}
        >
          github.com/ikykalok/File-Website-And-APK
        </a>
        .
      </p>

      <p style={{ marginTop: "48px", color: "var(--muted)" }}>
        <em>Last updated: December 1, 2026</em>
      </p>
    </div>
  );
}
