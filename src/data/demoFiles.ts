export type DemoScreen =
  | "home"
  | "storage"
  | "analysis"
  | "images"
  | "videos"
  | "audio"
  | "documents"
  | "downloads"
  | "apps";

export interface DemoFileItem {
  id: string;
  name: string;
  meta: string;
  size: string;
  category: "image" | "video" | "audio" | "document" | "download" | "app" | "folder";
  previewColor?: string;
  previewText?: string;
  children?: DemoFileItem[];
}

export const DEMO_IMAGES: DemoFileItem[] = [
  { id: "img-1", name: "Mountain_Sunrise.jpg", meta: "Today · 4032×3024", size: "3.4 MB", category: "image", previewColor: "#cfe8d5" },
  { id: "img-2", name: "Workspace_Setup.png", meta: "Yesterday · 1920×1080", size: "1.8 MB", category: "image", previewColor: "#dce6f7" },
  { id: "img-3", name: "City_Evening.jpg", meta: "28 Nov · 3000×2000", size: "2.6 MB", category: "image", previewColor: "#f3dfd3" },
  { id: "img-4", name: "Notes_Scan.png", meta: "24 Nov · 1440×2560", size: "940 KB", category: "image", previewColor: "#efe7d1" },
];

export const DEMO_VIDEOS: DemoFileItem[] = [
  { id: "vid-1", name: "Trip_Highlights.mp4", meta: "01:24 · 1080p", size: "48.2 MB", category: "video" },
  { id: "vid-2", name: "Screen_Recording_01.mp4", meta: "00:38 · 720p", size: "14.5 MB", category: "video" },
];

export const DEMO_AUDIO: DemoFileItem[] = [
  { id: "aud-1", name: "Morning_LoFi.mp3", meta: "03:18 · 320 kbps", size: "7.6 MB", category: "audio" },
  { id: "aud-2", name: "Voice_Note_Dec02.m4a", meta: "01:05 · AAC", size: "1.2 MB", category: "audio" },
];

export const DEMO_DOCUMENTS: DemoFileItem[] = [
  {
    id: "doc-1",
    name: "Project_Brief.pdf",
    meta: "PDF Document · 4 pages",
    size: "2.4 MB",
    category: "document",
    previewText: "My File — Project Brief\n\n• Clean local & SD card browsing\n• Storage analysis & cache cleanup\n• Cloud drives & SMB/FTP/SFTP/WebDAV",
  },
  {
    id: "doc-2",
    name: "Release_Notes.txt",
    meta: "Plain Text · UTF-8",
    size: "12 KB",
    category: "document",
    previewText: "My File Release Notes\n\n- Added Storage Analysis breakdown\n- Improved Split APK installer\n- Faster search across folders",
  },
];

export const DEMO_DOWNLOADS: DemoFileItem[] = [
  { id: "dl-1", name: "My.File.v3.6.0.apk", meta: "APK Package · Today", size: "14.2 MB", category: "download" },
  { id: "dl-2", name: "Design_Specs.pdf", meta: "PDF · Yesterday", size: "1.9 MB", category: "download" },
];

export const DEMO_APPS: DemoFileItem[] = [
  { id: "app-1", name: "My File", meta: "v3.6.0 · com.ikykalok.MyFile", size: "14.2 MB", category: "app" },
  { id: "app-2", name: "Notes", meta: "v2.4.1 · System", size: "28.0 MB", category: "app" },
  { id: "app-3", name: "Camera", meta: "v9.1.0 · System", size: "112 MB", category: "app" },
];

export const DEMO_STORAGE_ROOT: DemoFileItem[] = [
  {
    id: "fld-dcim",
    name: "DCIM",
    meta: "2 items",
    size: "Folder",
    category: "folder",
    children: DEMO_IMAGES.slice(0, 2),
  },
  {
    id: "fld-download",
    name: "Download",
    meta: "2 items",
    size: "Folder",
    category: "folder",
    children: DEMO_DOWNLOADS,
  },
  {
    id: "fld-documents",
    name: "Documents",
    meta: "2 items",
    size: "Folder",
    category: "folder",
    children: DEMO_DOCUMENTS,
  },
  {
    id: "fld-music",
    name: "Music",
    meta: "2 items",
    size: "Folder",
    category: "folder",
    children: DEMO_AUDIO,
  },
];
