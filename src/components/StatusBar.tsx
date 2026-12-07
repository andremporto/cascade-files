import { formatBytes } from "../utils/format";
import type { ClipboardState, FileEntry, SpaceInfo } from "../types/files";

interface Props {
  count: number;
  selectedEntries: FileEntry[];
  clipboard: ClipboardState;
  space: SpaceInfo | null;
}

export function StatusBar({ count, selectedEntries, clipboard, space }: Props) {
  const selCount = selectedEntries.length;
  const selBytes = selectedEntries.reduce((acc, e) => acc + (e.isDir ? 0 : e.size), 0);
  const clipLabel =
    clipboard.paths.length > 0
      ? `${clipboard.paths.length} ${clipboard.mode === "cut" ? "recortado(s)" : "copiado(s)"}`
      : null;

  return (
    <footer className="statusbar">
      <span>
        {count} {count === 1 ? "item" : "itens"}
        {selCount === 1 &&
          ` • 1 selecionado${selectedEntries[0].isDir ? "" : ` • ${formatBytes(selBytes)}`}`}
        {selCount > 1 && ` • ${selCount} selecionados • ${formatBytes(selBytes)}`}
      </span>
      {clipLabel && <span>{clipLabel}</span>}
      <span>{space ? `${formatBytes(space.availBytes)} livres` : ""}</span>
    </footer>
  );
}
