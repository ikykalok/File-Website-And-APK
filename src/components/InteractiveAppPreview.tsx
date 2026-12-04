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

type ExtendedScreen = DemoScreen | "search" | "recycle" | "settings" | "about" | "cloud" | "remote";
type SortBy = "name" | "date" | "size";
type ViewMode = "list" | "grid";
type SearchFilter = "All" | "Images" | "Videos" | "Audio" | "Documents" | "Other";

export function InteractiveAppPreview() {
  const [screen, setScreen] = useState<ExtendedScreen>("home");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sortSheetOpen, setSortSheetOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [sortBy, setSortBy] = useState<SortBy>("name");
  const [showHidden, setShowHidden] = useState(false);
  const [folderStack, setFolderStack] = useState<DemoFileItem[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [recycledItems, setRecycledItems] = useState<DemoFileItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFilter, setSearchFilter] = useState<SearchFilter>("All");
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

  const showNotice = (msg: string) => {
    setDemoNotice(msg);
    setTimeout(() => setDemoNotice(null), 2400);
  };

  const navigateTo = (next: ExtendedScreen) => {
    setScreen(next);
    setDrawerOpen(false);
    setSortSheetOpen(false);
    setSelectedIds([]);
    if (next !== "storage") setFolderStack([]);
  };

  const goBack = () => {
    if (previewItem) {
      setPreviewItem(null);
      return;
    }
    if (sortSheetOpen) {
      setSortSheetOpen(false);
      return;
    }
    if (drawerOpen) {
      setDrawerOpen(false);
      return;
    }
    if (selectedIds.length > 0) {
      setSelectedIds([]);
      return;
    }
    if (screen === "storage" && folderStack.length > 0) {
      setFolderStack((prev) => prev.slice(0, -1));
      return;
    }
    setScreen("home");
    setSearchQuery("");
  };

  const sortItems = (items: DemoFileItem[]) => {
    return [...items].sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "size") return a.size.localeCompare(b.size);
      return a.meta.localeCompare(b.meta);
    });
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allFiles.filter((f) => {
      const matchesQuery = !q || f.name.toLowerCase().includes(q);
      const matchesFilter =
        searchFilter === "All" ||
        (searchFilter === "Images" && f.category === "image") ||
        (searchFilter === "Videos" && f.category === "video") ||
        (searchFilter === "Audio" && f.category === "audio") ||
        (searchFilter === "Documents" && f.category === "document") ||
        (searchFilter === "Other" && f.category === "download");
      return matchesQuery && matchesFilter;
    });
  }, [allFiles, searchQuery, searchFilter]);

  const currentFolderItems = useMemo(() => {
    const base =
      folderStack.length > 0
        ? folderStack[folderStack.length - 1].children || []
        : DEMO_STORAGE_ROOT;
    const recycledIds = new Set(recycledItems.map((r) => r.id));
    return sortItems(base.filter((item) => !recycledIds.has(item.id)));
  }, [folderStack, recycledItems, sortBy]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const moveSelectedToRecycleBin = (items: DemoFileItem[]) => {
    const toRecycle = items.filter((i) => selectedIds.includes(i.id));
    if (toRecycle.length === 0) return;
    setRecycledItems((prev) => [...prev, ...toRecycle]);
    setSelectedIds([]);
    showNotice(`Moved ${toRecycle.length} item(s) to Recycle Bin (demo).`);
  };

  const screenTitle: Record<ExtendedScreen, string> = {
    home: "My File",
    storage: folderStack.length > 0 ? folderStack[folderStack.length - 1].name : "Main storage",
    analysis: "Storage analysis",
    images: "Images",
    videos: "Videos",
    audio: "Audio",
    documents: "Documents",
    downloads: "Downloads",
    apps: "Apps",
    search: "Search",
    recycle: "Recycle Bin",
    settings: "Settings",
    about: "About",
    cloud: "Cloud",
    remote: "Remote",
  };

  const renderFileList = (rawItems: DemoFileItem[], allowSelect = true) => {
    const items = sortItems(rawItems);
    if (items.length === 0) {
      return (
        <div style={{ textAlign: "center", padding: "32px 12px", color: "#625D55", fontSize: "12px" }}>
          No items here.
        </div>
      );
    }
    return (
      <div
        style={{
          display: viewMode === "grid" ? "grid" : "flex",
          gridTemplateColumns: viewMode === "grid" ? "repeat(2, 1fr)" : undefined,
          flexDirection: viewMode === "list" ? "column" : undefined,
          gap: "8px",
        }}
      >
        {items.map((item) => {
          const isSelected = selectedIds.includes(item.id);
          return (
            <div
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "10px 12px",
                background: isSelected ? "#FFF09A" : "#FFFCF6",
                border: "2px solid #171512",
                boxShadow: "2px 2px 0px #171512",
                borderRadius: "14px",
              }}
            >
              <button
                type="button"
                onClick={() => {
                  if (selectedIds.length > 0 && allowSelect) {
                    toggleSelect(item.id);
                  } else if (item.category === "folder") {
                    setFolderStack((prev) => [...prev, item]);
                  } else {
                    setPreviewItem(item);
                  }
                }}
                style={{
                  flex: 1,
                  minWidth: 0,
                  background: "transparent",
                  border: 0,
                  textAlign: "left",
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                <div
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "#171512",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {item.category === "folder" ? "📁 " : ""}
                  {item.name}
                </div>
                <div style={{ fontSize: "10px", color: "#625D55", marginTop: "2px" }}>
                  {item.meta} · {item.size}
                </div>
              </button>
              {allowSelect && (
                <button
                  type="button"
                  aria-label={`Select ${item.name}`}
                  onClick={() => toggleSelect(item.id)}
                  style={{
                    width: "20px",
                    height: "20px",
                    borderRadius: "6px",
                    border: "2px solid #171512",
                    background: isSelected ? "#171512" : "#FFFFFF",
                    color: "#FFF09A",
                    fontSize: "11px",
                    fontWeight: 800,
                    cursor: "pointer",
                    flexShrink: 0,
                    marginLeft: "8px",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  {isSelected ? "✓" : ""}
                </button>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="phone-wrap" style={{ height: "auto" }}>
      <div
        className="phone"
        style={{
          height: "600px",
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
          <span>2:05</span>
          <i />
          <span>5G · 82%</span>
        </div>

        {/* App Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "6px 14px 10px",
            flexShrink: 0,
            borderBottom: "2px solid rgba(23, 21, 18, 0.08)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", minWidth: 0 }}>
            {screen === "home" ? (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation drawer"
                style={{
                  width: "30px",
                  height: "30px",
                  borderRadius: "10px",
                  border: "2px solid #171512",
                  background: "#FFFCF6",
                  boxShadow: "2px 2px 0px #171512",
                  cursor: "pointer",
                  fontWeight: 800,
                  fontSize: "14px",
                }}
              >
                ≡
              </button>
            ) : (
              <button
                type="button"
                onClick={goBack}
                aria-label="Go back"
                style={{
                  width: "30px",
                  height: "30px",
                  borderRadius: "10px",
                  border: "2px solid #171512",
                  background: "#FFFCF6",
                  boxShadow: "2px 2px 0px #171512",
                  cursor: "pointer",
                  fontWeight: 800,
                  fontSize: "14px",
                }}
              >
                ←
              </button>
            )}
            <strong
              style={{
                fontSize: "16px",
                fontWeight: 800,
                color: "#171512",
                fontFamily: "Manrope, sans-serif",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {selectedIds.length > 0 ? `${selectedIds.length} selected` : screenTitle[screen]}
            </strong>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            {screen !== "search" && (
              <button
                type="button"
                onClick={() => navigateTo("search")}
                aria-label="Search files"
                style={{
                  width: "30px",
                  height: "30px",
                  borderRadius: "10px",
                  border: "2px solid #171512",
                  background: "#FFF09A",
                  boxShadow: "2px 2px 0px #171512",
                  cursor: "pointer",
                  fontSize: "12px",
                }}
              >
                🔍
              </button>
            )}
            {screen !== "home" && screen !== "search" && screen !== "settings" && screen !== "about" && (
              <button
                type="button"
                onClick={() => setSortSheetOpen(true)}
                aria-label="View and sort"
                style={{
                  width: "30px",
                  height: "30px",
                  borderRadius: "10px",
                  border: "2px solid #171512",
                  background: "#E9DDFB",
                  boxShadow: "2px 2px 0px #171512",
                  cursor: "pointer",
                  fontSize: "12px",
                  fontWeight: 800,
                }}
              >
                ⇅
              </button>
            )}
          </div>
        </div>

        {/* Scrollable Body */}
        <div style={{ flex: 1, overflowY: "auto", padding: "12px 14px 16px", overscrollBehavior: "contain" }}>
          {screen === "home" ? (
            <>
              {/* Main Storage Card */}
              <div
                onClick={() => navigateTo("storage")}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") navigateTo("storage");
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
                    }}
                  >
                    30% used
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "baseline", gap: "6px", marginBottom: "8px" }}>
                  <span style={{ fontSize: "24px", fontWeight: 800, fontFamily: "Manrope, sans-serif" }}>38.5</span>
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
                      navigateTo("analysis");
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
                <span style={{ fontSize: "13px", fontWeight: 800 }}>Browse files</span>
                <span style={{ fontSize: "9px", fontWeight: 800, color: "#625D55", letterSpacing: "0.8px" }}>BY CATEGORY</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px", marginBottom: "12px" }}>
                {(
                  [
                    ["downloads", "Downloads", "2 files", "#e3efd8"],
                    ["images", "Images", "4 files", "#F3D2E3"],
                    ["videos", "Videos", "2 files", "#e3ecfb"],
                    ["audio", "Audio", "2 files", "#E9DDFB"],
                    ["documents", "Documents", "2 files", "#FFF09A"],
                    ["apps", "Apps", "3 apps", "#ddf4ec"],
                  ] as const
                ).map(([target, label, sub, bg]) => (
                  <button
                    key={target}
                    type="button"
                    onClick={() => navigateTo(target)}
                    style={{
                      background: "#FFFCF6",
                      border: "2px solid #171512",
                      boxShadow: "2px 2px 0px #171512",
                      borderRadius: "14px",
                      padding: "10px 8px",
                      textAlign: "left",
                      cursor: "pointer",
                    }}
                  >
                    <div style={{ width: "24px", height: "24px", borderRadius: "8px", background: bg, border: "1.5px solid #171512", marginBottom: "6px" }} />
                    <div style={{ fontSize: "11px", fontWeight: 800 }}>{label}</div>
                    <div style={{ fontSize: "9px", color: "#625D55", fontWeight: 600 }}>{sub}</div>
                  </button>
                ))}
              </div>

              {/* Your Spaces */}
              <div style={{ fontSize: "13px", fontWeight: 800, marginBottom: "8px" }}>Your spaces</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                {(
                  [
                    ["cloud", "Cloud", "Drive, Dropbox"],
                    ["remote", "Remote", "SMB / FTP"],
                    ["recycle", "Recycle Bin", `${recycledItems.length} items`],
                  ] as const
                ).map(([target, title, sub]) => (
                  <button
                    key={target}
                    type="button"
                    onClick={() => navigateTo(target)}
                    style={{
                      background: "#FFFCF6",
                      border: "2px solid #171512",
                      boxShadow: "2px 2px 0px #171512",
                      borderRadius: "14px",
                      padding: "10px 8px",
                      textAlign: "left",
                      cursor: "pointer",
                    }}
                  >
                    <div style={{ fontSize: "11px", fontWeight: 800 }}>{title} ↗</div>
                    <div style={{ fontSize: "9px", color: "#625D55", marginTop: "2px" }}>{sub}</div>
                  </button>
                ))}
              </div>
            </>
          ) : screen === "search" ? (
            <div>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search local files & folders..."
                autoFocus
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "14px",
                  border: "2px solid #171512",
                  background: "#FFFCF6",
                  fontSize: "12px",
                  marginBottom: "10px",
                  outline: "none",
                }}
              />
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "12px" }}>
                {(["All", "Images", "Videos", "Audio", "Documents", "Other"] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSearchFilter(cat)}
                    style={{
                      padding: "4px 10px",
                      borderRadius: "99px",
                      border: "1.5px solid #171512",
                      background: searchFilter === cat ? "#171512" : "#FFFCF6",
                      color: searchFilter === cat ? "#FFF09A" : "#171512",
                      fontSize: "10px",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              {renderFileList(searchResults, false)}
            </div>
          ) : screen === "storage" ? (
            <>
              <div style={{ fontSize: "10px", fontWeight: 700, color: "#625D55", marginBottom: "8px" }}>
                Home &gt; Main storage {folderStack.map((f) => `> ${f.name}`).join(" ")}
              </div>
              {renderFileList(currentFolderItems, true)}
            </>
          ) : screen === "analysis" ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ background: "#FFF09A", borderRadius: "16px", padding: "12px", border: "2px solid #171512", boxShadow: "3px 3px 0px #171512" }}>
                <div style={{ fontSize: "12px", fontWeight: 800 }}>Main storage · 89.5 GB free</div>
                <div style={{ fontSize: "11px", marginTop: "4px" }}>Images: 8.7 MB · Audio: 8.8 MB · Videos: 62.7 MB</div>
              </div>
              <div style={{ background: "#E9DDFB", borderRadius: "16px", padding: "12px", border: "2px solid #171512", boxShadow: "3px 3px 0px #171512" }}>
                <div style={{ fontSize: "12px", fontWeight: 800 }}>Cache files</div>
                <div style={{ fontSize: "11px", marginTop: "4px" }}>Temporary app cache can be cleared in the Android app.</div>
              </div>
            </div>
          ) : screen === "images" ? (
            renderFileList(DEMO_IMAGES, true)
          ) : screen === "videos" ? (
            renderFileList(DEMO_VIDEOS, true)
          ) : screen === "audio" ? (
            renderFileList(DEMO_AUDIO, true)
          ) : screen === "documents" ? (
            renderFileList(DEMO_DOCUMENTS, true)
          ) : screen === "downloads" ? (
            renderFileList(DEMO_DOWNLOADS, true)
          ) : screen === "apps" ? (
            renderFileList(DEMO_APPS, false)
          ) : screen === "recycle" ? (
            recycledItems.length > 0 ? (
              renderFileList(recycledItems, false)
            ) : (
              <div style={{ textAlign: "center", padding: "32px 12px", color: "#625D55", fontSize: "12px" }}>
                Recycle Bin is empty (0 B).
              </div>
            )
          ) : screen === "cloud" ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {["Google Drive", "Dropbox", "OneDrive", "Box", "Nextcloud", "pCloud", "Yandex"].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => showNotice(`${p} connects in the Android app.`)}
                  style={{
                    padding: "10px 12px",
                    background: "#FFFCF6",
                    border: "2px solid #171512",
                    borderRadius: "14px",
                    textAlign: "left",
                    fontWeight: 700,
                    fontSize: "12px",
                    cursor: "pointer",
                  }}
                >
                  + Add {p}
                </button>
              ))}
            </div>
          ) : screen === "remote" ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {["Local Network", "SMB", "FTP", "SFTP", "WebDAV"].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => showNotice(`${p} connects in the Android app.`)}
                  style={{
                    padding: "10px 12px",
                    background: "#FFFCF6",
                    border: "2px solid #171512",
                    borderRadius: "14px",
                    textAlign: "left",
                    fontWeight: 700,
                    fontSize: "12px",
                    cursor: "pointer",
                  }}
                >
                  + Add {p}
                </button>
              ))}
            </div>
          ) : screen === "settings" ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px", background: "#FFFCF6", border: "2px solid #171512", borderRadius: "14px", fontSize: "12px", fontWeight: 700 }}>
                <span>Show hidden files</span>
                <input type="checkbox" checked={showHidden} onChange={(e) => setShowHidden(e.target.checked)} />
              </label>
              <div style={{ padding: "12px", background: "#E9DDFB", border: "2px solid #171512", borderRadius: "14px", fontSize: "12px", fontWeight: 700 }}>
                Recycle Bin enabled by default
              </div>
            </div>
          ) : (
            <div style={{ padding: "16px", background: "#FFFCF6", border: "2px solid #171512", borderRadius: "16px", fontSize: "12px" }}>
              <strong>My File v3.6.0</strong>
              <p style={{ color: "#625D55", marginTop: "6px" }}>Smart Android File Manager · com.ikykalok.MyFile</p>
            </div>
          )}
        </div>

        {/* Selection Action Bar */}
        {selectedIds.length > 0 && (
          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              padding: "8px 10px",
              background: "#FFFCF6",
              borderTop: "2.5px solid #171512",
              flexShrink: 0,
            }}
          >
            <button type="button" onClick={() => showNotice("Copy available in Android app.")} style={{ border: 0, background: "transparent", fontSize: "11px", fontWeight: 800, cursor: "pointer" }}>
              Copy
            </button>
            <button type="button" onClick={() => showNotice("Move available in Android app.")} style={{ border: 0, background: "transparent", fontSize: "11px", fontWeight: 800, cursor: "pointer" }}>
              Move
            </button>
            <button
              type="button"
              onClick={() => moveSelectedToRecycleBin(currentFolderItems)}
              style={{ background: "#F3D2E3", padding: "4px 10px", borderRadius: "99px", border: "1.5px solid #171512", fontSize: "11px", fontWeight: 800, cursor: "pointer" }}
            >
              Delete
            </button>
          </div>
        )}

        {/* Navigation Drawer Overlay */}
        {drawerOpen && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(23, 21, 18, 0.45)",
              zIndex: 15,
              display: "flex",
            }}
            onClick={() => setDrawerOpen(false)}
          >
            <div
              style={{
                width: "78%",
                height: "100%",
                background: "#FFF8EE",
                borderRight: "3px solid #171512",
                padding: "16px 12px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                overflowY: "auto",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <strong style={{ fontSize: "15px", fontWeight: 800, marginBottom: "6px" }}>Navigation</strong>
              {(
                [
                  ["home", "Home"],
                  ["storage", "Main storage (30%)"],
                  ["recycle", `Recycle Bin (${recycledItems.length})`],
                  ["images", "Images"],
                  ["videos", "Videos"],
                  ["downloads", "Downloads"],
                  ["documents", "Documents"],
                  ["audio", "Audio"],
                  ["settings", "Settings"],
                  ["about", "About"],
                ] as const
              ).map(([target, label]) => (
                <button
                  key={target}
                  type="button"
                  onClick={() => navigateTo(target)}
                  style={{
                    padding: "9px 12px",
                    borderRadius: "12px",
                    border: "2px solid #171512",
                    background: screen === target ? "#FFF09A" : "#FFFCF6",
                    textAlign: "left",
                    fontSize: "12px",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* View & Sort Bottom Sheet */}
        {sortSheetOpen && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(23, 21, 18, 0.45)",
              zIndex: 15,
              display: "flex",
              alignItems: "flex-end",
            }}
            onClick={() => setSortSheetOpen(false)}
          >
            <div
              style={{
                width: "100%",
                background: "#FFFCF6",
                borderTop: "3px solid #171512",
                borderRadius: "22px 22px 0 0",
                padding: "16px",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ fontSize: "13px", fontWeight: 800, marginBottom: "10px" }}>View &amp; Sort</div>
              <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
                {(["list", "grid"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setViewMode(m)}
                    style={{
                      flex: 1,
                      padding: "8px",
                      borderRadius: "10px",
                      border: "2px solid #171512",
                      background: viewMode === m ? "#FFF09A" : "#FFFFFF",
                      fontSize: "11px",
                      fontWeight: 800,
                      cursor: "pointer",
                    }}
                  >
                    {m.toUpperCase()}
                  </button>
                ))}
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                {(["name", "date", "size"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSortBy(s)}
                    style={{
                      flex: 1,
                      padding: "8px",
                      borderRadius: "10px",
                      border: "2px solid #171512",
                      background: sortBy === s ? "#E9DDFB" : "#FFFFFF",
                      fontSize: "11px",
                      fontWeight: 800,
                      cursor: "pointer",
                    }}
                  >
                    Sort: {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* In-App File Preview Overlay */}
        {previewItem && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "#171512",
              color: "#FFF8EE",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              zIndex: 20,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "12px", fontWeight: 800, color: "#FFF09A" }}>
                {previewItem.category.toUpperCase()} PREVIEW
              </span>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                style={{
                  background: "#FFF09A",
                  color: "#171512",
                  border: "2px solid #171512",
                  borderRadius: "99px",
                  padding: "4px 12px",
                  fontSize: "11px",
                  fontWeight: 800,
                  cursor: "pointer",
                }}
              >
                Close
              </button>
            </div>
            <div>
              {previewItem.previewColor && (
                <div style={{ height: "140px", borderRadius: "16px", background: previewItem.previewColor, marginBottom: "14px" }} />
              )}
              {previewItem.previewText && (
                <pre style={{ background: "rgba(255,255,255,0.08)", padding: "12px", borderRadius: "12px", fontSize: "11px", lineHeight: 1.5, whiteSpace: "pre-wrap", marginBottom: "14px" }}>
                  {previewItem.previewText}
                </pre>
              )}
              <div style={{ fontSize: "15px", fontWeight: 800 }}>{previewItem.name}</div>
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
              background: "#171512",
              color: "#FFF09A",
              padding: "8px 12px",
              borderRadius: "12px",
              fontSize: "11px",
              fontWeight: 700,
              textAlign: "center",
              zIndex: 25,
            }}
          >
            {demoNotice}
          </div>
        )}
      </div>
    </div>
  );
}
