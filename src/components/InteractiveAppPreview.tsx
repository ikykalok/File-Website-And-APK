"use client";

import { useMemo, useState } from "react";
import {
  DEMO_APPS,
  DEMO_AUDIO,
  DEMO_DOCUMENTS,
  DEMO_DOWNLOADS,
  DEMO_IMAGES,
  DEMO_STORAGE_ROOT,
  DEMO_VIDEOS,
  type DemoFileItem,
  type DemoScreen,
} from "@/data/demoFiles";

export function InteractiveAppPreview() {
  const [screen, setScreen] = useState<DemoScreen>("home");
  const [folderStack, setFolderStack] = useState<DemoFileItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [previewItem, setPreviewItem] = useState<DemoFileItem | null>(null);
  const [demoNotice, setDemoNotice] = useState<string | null>(null);

  const allFiles = useMemo(
    () => [
      ...DEMO_IMAGES,
      ...DEMO_VIDEOS,
      ...DEMO_AUDIO,
      ...DEMO_DOCUMENTS,
      ...DEMO_DOWNLOADS,
    ],
    []
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return allFiles.filter((f) => f.name.toLowerCase().includes(q));
  }, [allFiles, searchQuery]);

  const showNotice = (msg: string) => {
    setDemoNotice(msg);
    setTimeout(() => setDemoNotice(null), 2600);
  };

  const goBack = () => {
    if (previewItem) {
      setPreviewItem(null);
      return;
    }
    if (screen === "storage" && folderStack.length > 0) {
      setFolderStack((prev) => prev.slice(0, -1));
      return;
    }
    setScreen("home");
    setSearchQuery("");
  };

  const currentFolderItems =
    folderStack.length > 0
      ? folderStack[folderStack.length - 1].children || []
      : DEMO_STORAGE_ROOT;

  const screenTitle: Record<DemoScreen, string> = {
    home: "My File",
    storage: folderStack.length > 0 ? folderStack[folderStack.length - 1].name : "Main storage",
    analysis: "Storage analysis",
    images: "Images",
    videos: "Videos",
    audio: "Audio",
    documents: "Documents",
    downloads: "Downloads",
    apps: "Apps",
  };

  const renderFileList = (items: DemoFileItem[]) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => {
            if (item.category === "folder") {
              setFolderStack((prev) => [...prev, item]);
            } else {
              setPreviewItem(item);
            }
          }}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "10px 12px",
            background: "#ffffff",
            border: "1px solid rgba(19, 52, 42, 0.08)",
            borderRadius: "14px",
            cursor: "pointer",
            textAlign: "left",
            width: "100%",
          }}
        >
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontSize: "12px",
                fontWeight: 600,
                color: "#172520",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {item.category === "folder" ? "📁 " : ""}
              {item.name}
            </div>
            <div style={{ fontSize: "10px", color: "#65736c", marginTop: "2px" }}>
              {item.meta}
            </div>
          </div>
          <span style={{ fontSize: "10px", fontWeight: 600, color: "#2c6e58", flexShrink: 0, marginLeft: "8px" }}>
            {item.size}
          </span>
        </button>
      ))}
    </div>
  );

  return (
    <div className="phone-wrap" style={{ height: "auto" }}>
      <div className="phone-glow" />
      <div
        className="phone"
        style={{
          height: "580px",
          display: "flex",
          flexDirection: "column",
          background: "#FFF8EE",
          border: "3px solid #171512",
          boxShadow: "6px 6px 0px #171512",
          borderRadius: "34px",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* Status bar */}
        <div className="phone-top" style={{ padding: "8px 16px 4px", flexShrink: 0 }}>
          <span>9:55</span>
          <i />
          <span>5G</span>
        </div>

        {/* App Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "6px 16px 10px",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {screen !== "home" && (
              <button
                type="button"
                onClick={goBack}
                aria-label="Go back"
                style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  border: "1px solid rgba(19, 52, 42, 0.12)",
                  background: "#ffffff",
                  cursor: "pointer",
                  display: "grid",
                  placeItems: "center",
                  fontSize: "14px",
                  color: "#172520",
                }}
              >
                ←
              </button>
            )}
            <strong style={{ fontSize: "17px", fontWeight: 800, color: "#172520", fontFamily: "Manrope, sans-serif" }}>
              {screenTitle[screen]}
            </strong>
          </div>
          <span
            style={{
              fontSize: "9px",
              fontWeight: 700,
              padding: "3px 8px",
              borderRadius: "99px",
              background: "#eaeee2",
              color: "#2c6e58",
              letterSpacing: "0.4px",
            }}
          >
            DEMO
          </span>
        </div>

        {/* Scrollable Content */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "0 14px 16px",
            overscrollBehavior: "contain",
          }}
        >
          {/* Search Bar on Home */}
          {screen === "home" && (
            <div style={{ marginBottom: "12px" }}>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search your files..."
                aria-label="Search demo files"
                style={{
                  width: "100%",
                  padding: "9px 12px",
                  borderRadius: "14px",
                  border: "1px solid rgba(19, 52, 42, 0.08)",
                  background: "#eaeee2",
                  fontSize: "12px",
                  color: "#172520",
                  outline: "none",
                }}
              />
            </div>
          )}

          {/* Search Results */}
          {screen === "home" && searchQuery.trim().length > 0 ? (
            <div>
              <div style={{ fontSize: "11px", fontWeight: 700, color: "#65736c", marginBottom: "8px" }}>
                Search results ({searchResults.length})
              </div>
              {searchResults.length > 0 ? (
                renderFileList(searchResults)
              ) : (
                <div style={{ fontSize: "12px", color: "#65736c", textAlign: "center", padding: "24px 0" }}>
                  No matching demo files found.
                </div>
              )}
            </div>
          ) : screen === "home" ? (
            <>
              {/* Main Storage Card */}
              <div
                onClick={() => {
                  setFolderStack([]);
                  setScreen("storage");
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    setFolderStack([]);
                    setScreen("storage");
                  }
                }}
                style={{
                  background: "#FFF09A",
                  color: "#171512",
                  border: "2.5px solid #171512",
                  boxShadow: "4px 4px 0px #171512",
                  borderRadius: "20px",
                  padding: "14px",
                  marginBottom: "14px",
                  cursor: "pointer",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: 800 }}>Main storage ↗</span>
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: 800,
                      padding: "2px 8px",
                      borderRadius: "99px",
                      background: "#FFFCF6",
                      border: "1.5px solid #171512",
                      color: "#171512",
                    }}
                  >
                    30% used
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "baseline", gap: "6px", marginBottom: "8px" }}>
                  <span style={{ fontSize: "24px", fontWeight: 800, color: "#171512", fontFamily: "Manrope, sans-serif" }}>
                    38.5
                  </span>
                  <span style={{ fontSize: "11px", fontWeight: 600 }}>GB of 128 GB</span>
                </div>
                <div style={{ height: "8px", borderRadius: "99px", background: "#FFFCF6", border: "1.5px solid #171512", overflow: "hidden", marginBottom: "10px" }}>
                  <div style={{ width: "30%", height: "100%", background: "#171512", borderRadius: "99px" }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "10px", fontWeight: 700 }}>89.5 GB free</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setScreen("analysis");
                    }}
                    style={{
                      background: "#E9DDFB",
                      color: "#171512",
                      border: "2px solid #171512",
                      boxShadow: "2px 2px 0px #171512",
                      borderRadius: "99px",
                      padding: "4px 10px",
                      fontSize: "10px",
                      fontWeight: 800,
                      cursor: "pointer",
                    }}
                  >
                    Storage analysis
                  </button>
                </div>
              </div>

              {/* Browse Files */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <span style={{ fontSize: "13px", fontWeight: 700, color: "#172520" }}>Browse files</span>
                <span style={{ fontSize: "9px", fontWeight: 700, color: "#65736c", letterSpacing: "0.8px" }}>BY CATEGORY</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px", marginBottom: "12px" }}>
                {(
                  [
                    ["downloads", "Downloads", "2 files", "#e3efd8"],
                    ["images", "Images", "4 files", "#f6e8dc"],
                    ["videos", "Videos", "2 files", "#e3ecfb"],
                    ["audio", "Audio", "2 files", "#efe5fa"],
                    ["documents", "Documents", "2 files", "#f4eed7"],
                    ["apps", "Apps", "3 apps", "#ddf4ec"],
                  ] as const
                ).map(([target, label, sub, bg]) => (
                  <button
                    key={target}
                    type="button"
                    onClick={() => setScreen(target)}
                    style={{
                      background: "#ffffff",
                      border: "1px solid rgba(19, 52, 42, 0.08)",
                      borderRadius: "14px",
                      padding: "10px 8px",
                      textAlign: "left",
                      cursor: "pointer",
                    }}
                  >
                    <div
                      style={{
                        width: "24px",
                        height: "24px",
                        borderRadius: "8px",
                        background: bg,
                        marginBottom: "6px",
                      }}
                    />
                    <div style={{ fontSize: "11px", fontWeight: 700, color: "#172520" }}>{label}</div>
                    <div style={{ fontSize: "9px", color: "#65736c" }}>{sub}</div>
                  </button>
                ))}
              </div>

              {/* Your Spaces */}
              <div style={{ fontSize: "13px", fontWeight: 700, color: "#172520", marginBottom: "8px" }}>
                Your spaces
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                {[
                  ["Cloud", "Online storage"],
                  ["Remote", "SMB / FTP / WebDAV"],
                  ["PC Access", "Local network"],
                ].map(([title, sub]) => (
                  <button
                    key={title}
                    type="button"
                    onClick={() => showNotice(`${title} connects in the Android app.`)}
                    style={{
                      background: "#ffffff",
                      border: "1px solid rgba(19, 52, 42, 0.08)",
                      borderRadius: "14px",
                      padding: "10px 8px",
                      textAlign: "left",
                      cursor: "pointer",
                    }}
                  >
                    <div style={{ fontSize: "11px", fontWeight: 700, color: "#172520" }}>{title} ↗</div>
                    <div style={{ fontSize: "9px", color: "#65736c", marginTop: "2px" }}>{sub}</div>
                  </button>
                ))}
              </div>
            </>
          ) : screen === "storage" ? (
            renderFileList(currentFolderItems)
          ) : screen === "analysis" ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ background: "#ffffff", borderRadius: "14px", padding: "12px", border: "1px solid rgba(19, 52, 42, 0.08)" }}>
                <div style={{ fontSize: "12px", fontWeight: 700, color: "#172520", marginBottom: "6px" }}>
                  Main storage · 89.5 GB free
                </div>
                <div style={{ fontSize: "11px", color: "#65736c" }}>
                  Images: 8.7 MB · Audio: 8.8 MB · Videos: 62.7 MB · Documents: 2.4 MB
                </div>
              </div>
              <div style={{ background: "#ffffff", borderRadius: "14px", padding: "12px", border: "1px solid rgba(19, 52, 42, 0.08)" }}>
                <div style={{ fontSize: "12px", fontWeight: 700, color: "#172520", marginBottom: "4px" }}>
                  Cache files
                </div>
                <div style={{ fontSize: "11px", color: "#65736c" }}>
                  Temporary app cache can be cleared in the Android app.
                </div>
              </div>
            </div>
          ) : screen === "images" ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px" }}>
              {DEMO_IMAGES.map((img) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setPreviewItem(img)}
                  style={{
                    background: "#ffffff",
                    border: "1px solid rgba(19, 52, 42, 0.08)",
                    borderRadius: "14px",
                    padding: "8px",
                    textAlign: "left",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      height: "72px",
                      borderRadius: "10px",
                      background: img.previewColor || "#eaeee2",
                      marginBottom: "6px",
                    }}
                  />
                  <div style={{ fontSize: "11px", fontWeight: 600, color: "#172520", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {img.name}
                  </div>
                  <div style={{ fontSize: "9px", color: "#65736c" }}>{img.size}</div>
                </button>
              ))}
            </div>
          ) : screen === "videos" ? (
            renderFileList(DEMO_VIDEOS)
          ) : screen === "audio" ? (
            renderFileList(DEMO_AUDIO)
          ) : screen === "documents" ? (
            renderFileList(DEMO_DOCUMENTS)
          ) : screen === "downloads" ? (
            renderFileList(DEMO_DOWNLOADS)
          ) : (
            renderFileList(DEMO_APPS)
          )}
        </div>

        {/* In-App File Preview Overlay */}
        {previewItem && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(19, 52, 42, 0.94)",
              color: "#ffffff",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              zIndex: 10,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "12px", fontWeight: 700, color: "#d4ea9a" }}>
                {previewItem.category.toUpperCase()} PREVIEW
              </span>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#ffffff",
                  border: 0,
                  borderRadius: "99px",
                  padding: "4px 10px",
                  fontSize: "11px",
                  cursor: "pointer",
                }}
              >
                Close
              </button>
            </div>
            <div>
              {previewItem.previewColor && (
                <div
                  style={{
                    height: "150px",
                    borderRadius: "16px",
                    background: previewItem.previewColor,
                    marginBottom: "14px",
                  }}
                />
              )}
              {previewItem.previewText && (
                <pre
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    padding: "12px",
                    borderRadius: "12px",
                    fontSize: "11px",
                    lineHeight: 1.5,
                    whiteSpace: "pre-wrap",
                    marginBottom: "14px",
                  }}
                >
                  {previewItem.previewText}
                </pre>
              )}
              <div style={{ fontSize: "15px", fontWeight: 700 }}>{previewItem.name}</div>
              <div style={{ fontSize: "12px", opacity: 0.8, marginTop: "4px" }}>
                {previewItem.meta} · {previewItem.size}
              </div>
            </div>
            <div style={{ fontSize: "10px", opacity: 0.7 }}>
              Interactive demo preview · Full file viewer available in My File for Android.
            </div>
          </div>
        )}

        {/* Demo Notice Toast */}
        {demoNotice && (
          <div
            style={{
              position: "absolute",
              bottom: "12px",
              left: "12px",
              right: "12px",
              background: "#13342a",
              color: "#d4ea9a",
              padding: "8px 12px",
              borderRadius: "12px",
              fontSize: "11px",
              fontWeight: 600,
              textAlign: "center",
              zIndex: 12,
            }}
          >
            {demoNotice}
          </div>
        )}
      </div>
    </div>
  );
}
