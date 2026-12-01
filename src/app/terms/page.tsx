import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions - My File",
  description:
    "Terms and conditions for downloading, installing, and using the My File Android application.",
};

export default function TermsPage() {
  return (
    <div className="doc-container">
      <a href="/" className="back-link">
        &larr; Back to My File
      </a>
      <h1 className="display-md">Terms &amp; Conditions</h1>
      <p>
        <strong>Please read these terms carefully before using My File.</strong> By downloading or
        using the app, you agree to these terms.
      </p>

      <h2>1. Application Usage</h2>
      <p>
        My File is an Android file management application designed for browsing, organizing,
        analyzing, and managing local, cloud, and network files.
      </p>

      <h2>2. User Responsibilities</h2>
      <ul>
        <li>You are responsible for the files you create, modify, move, or delete using My File.</li>
        <li>
          Always verify before permanently deleting files or emptying the Recycle Bin, as permanent
          deletions cannot be undone.
        </li>
        <li>
          When using network or remote access features (SMB, FTP, SFTP, WebDAV, or local HTTP
          sharing), ensure you are on a trusted network.
        </li>
      </ul>

      <h2>3. Device Storage Access</h2>
      <p>
        My File accesses your device storage only to perform file operations you initiate. You may
        grant or revoke storage permissions at any time through your Android system settings.
      </p>

      <h2>4. Third-Party Integrations</h2>
      <p>
        My File allows optional connections to third-party cloud providers (such as Google Drive,
        Dropbox, OneDrive, Box, Nextcloud, pCloud, and Yandex). Your use of those services is
        subject to their respective terms and privacy policies.
      </p>

      <h2>5. Disclaimer of Warranties</h2>
      <p>
        My File is provided &ldquo;as is&rdquo; without warranties of any kind, express or implied.
        The developer is not liable for any data loss or damages arising from the use of the
        application.
      </p>

      <h2>6. Updates &amp; Availability</h2>
      <p>
        Updates and APK releases are published on{" "}
        <a
          href="https://github.com/ikykalok/File-Website-And-APK/releases"
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: "underline" }}
        >
          GitHub Releases
        </a>
        . Features may be added, modified, or removed in future versions.
      </p>

      <p style={{ marginTop: "48px", color: "var(--muted)" }}>
        <em>Last updated: December 1, 2026</em>
      </p>
    </div>
  );
}
