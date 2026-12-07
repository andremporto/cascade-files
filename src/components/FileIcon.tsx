import {
  AppWindow,
  Archive,
  Clock,
  Download,
  File,
  FileCode,
  FileSpreadsheet,
  FileText,
  Film,
  Folder,
  Home,
  Image as ImageIcon,
  Music,
  Package,
  Presentation,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { getAssetUrl } from "../api/tauri";
import type { FileEntry } from "../types/files";
import { useThemeFileIcon } from "../utils/iconCache";

export function PlaceIcon({ name, size = 16 }: { name: string; size?: number }) {
  const map: Record<string, typeof Home> = {
    home: Home,
    clock: Clock,
    "file-text": FileText,
    download: Download,
    image: ImageIcon,
    music: Music,
    film: Film,
    trash: Trash2,
  };
  const Icon = map[name] ?? Folder;
  return <Icon size={size} strokeWidth={1.8} />;
}

export function FileIcon({
  entry,
  size = 18,
  thumb = false,
  folderColor,
  cacheBust,
}: {
  entry: FileEntry;
  size?: number;
  thumb?: boolean;
  folderColor?: string;
  cacheBust?: string | number;
}) {
  const [thumbFailed, setThumbFailed] = useState(false);
  const [themeFailed, setThemeFailed] = useState(false);

  useEffect(() => {
    setThumbFailed(false);
    setThemeFailed(false);
  }, [entry.path, entry.modified, entry.size, cacheBust]);

  const maxThumbBytes = size >= 48 ? 2 * 1024 * 1024 : 512 * 1024;
  const showThumb =
    thumb &&
    entry.category === "image" &&
    entry.extension !== "svg" &&
    entry.size <= maxThumbBytes &&
    !thumbFailed;
  const themeUrl = useThemeFileIcon(entry.name, entry.category !== "folder" && !showThumb);

  if (entry.category === "folder") {
    return (
      <Folder
        size={size}
        className={"ic-folder" + (folderColor ? " custom-color" : "")}
        style={folderColor ? { color: folderColor } : undefined}
        fill="currentColor"
        strokeWidth={1.2}
      />
    );
  }
  if (showThumb) {
    const ver = `${entry.modified ?? 0}-${entry.size}${cacheBust ? `-${cacheBust}` : ""}`;
    return (
      <img
        className="thumb"
        style={{ width: size, height: size }}
        src={getAssetUrl(entry.path, ver)}
        loading="lazy"
        decoding="async"
        draggable={false}
        alt=""
        onError={() => setThumbFailed(true)}
      />
    );
  }
  if (themeUrl && !themeFailed) {
    return (
      <img
        className="mime-icon"
        style={{ width: size, height: size }}
        src={themeUrl}
        decoding="async"
        draggable={false}
        alt=""
        onError={() => setThemeFailed(true)}
      />
    );
  }
  switch (entry.category) {
    case "image":
    case "psd":
      return <ImageIcon size={size} className="ic-image" strokeWidth={1.8} />;
    case "video":
      return <Film size={size} className="ic-video" strokeWidth={1.8} />;
    case "audio":
      return <Music size={size} className="ic-audio" strokeWidth={1.8} />;
    case "archive":
      return <Archive size={size} className="ic-archive" strokeWidth={1.8} />;
    case "pdf":
      return <FileText size={size} className="ic-pdf" strokeWidth={1.8} />;
    case "docx":
      return <FileText size={size} className="ic-docx" strokeWidth={1.8} />;
    case "package":
      return <Package size={size} className="ic-package" strokeWidth={1.8} />;
    case "executable":
      return <AppWindow size={size} className="ic-executable" strokeWidth={1.8} />;
    case "spreadsheet":
      return <FileSpreadsheet size={size} className="ic-spreadsheet" strokeWidth={1.8} />;
    case "presentation":
      return <Presentation size={size} className="ic-presentation" strokeWidth={1.8} />;
    case "text":
      return <FileCode size={size} className="ic-text" strokeWidth={1.8} />;
    default:
      return <File size={size} className="ic-other" strokeWidth={1.8} />;
  }
}
