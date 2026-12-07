import { HardDrive, Network, PieChart, Pin, Plus, Sparkles, X, Eject } from "lucide-react";
import { useEffect, useState } from "react";
import type { DriveInfo, NetworkMount, SidebarPlace, TagDef } from "../types/files";
import { formatBytes } from "../utils/format";
import { PlaceIcon } from "./FileIcon";

const DEFAULT_TAG_IDS = new Set(["red", "orange", "yellow", "green", "blue", "purple", "gray"]);

interface Props {
  places: SidebarPlace[];
  pinned: string[];
  drives: DriveInfo[];
  network: NetworkMount[];
  tags: TagDef[];
  tagCounts: Record<string, number>;
  folderColors: Record<string, string>;
  activePath: string;
  onNavigate: (path: string) => void;
  onUnpin: (path: string) => void;
  onEject: (mountPoint: string) => void;
  onDropOnPath: (destPath: string, copy: boolean, dt?: DataTransfer) => void;
  onDropToTrash: () => void;
  onDropToPin: () => void;
  onSelectTag: (tagId: string) => void;
  onDropToTag: (tagId: string) => void;
  onNewTag: () => void;
  onDeleteTag: (tagId: string) => void;
}

export function Sidebar(p: Props) {
  const [dropId, setDropId] = useState<string | null>(null);

  useEffect(() => {
    const clear = () => setDropId(null);
    window.addEventListener("dragend", clear);
    window.addEventListener("drop", clear);
    window.addEventListener("blur", clear);
    window.addEventListener("pointerdown", clear);
    return () => {
      window.removeEventListener("dragend", clear);
      window.removeEventListener("drop", clear);
      window.removeEventListener("blur", clear);
      window.removeEventListener("pointerdown", clear);
    };
  }, []);

  const dropProps = (id: string, onDrop: (copy: boolean, dt: DataTransfer) => void, disabled = false) => ({
    onDragOver: (e: React.DragEvent) => {
      if (disabled) return;
      e.preventDefault();
      e.stopPropagation();
      e.dataTransfer.dropEffect = e.ctrlKey ? "copy" : "move";
      setDropId(id);
    },
    onDragLeave: (e: React.DragEvent) => {
      const rel = e.relatedTarget as Node | null;
      if (rel && e.currentTarget.contains(rel)) return;
      setDropId((d) => (d === id ? null : d));
    },
    onDrop: (e: React.DragEvent) => {
      if (disabled) return;
      e.preventDefault();
      e.stopPropagation();
      setDropId(null);
      onDrop(e.ctrlKey, e.dataTransfer);
    },
  });

  const item = (
    key: string,
    path: string,
    icon: React.ReactNode,
    label: string,
    extra?: React.ReactNode,
    dnd?: ReturnType<typeof dropProps>,
  ) => (
    <div
      key={key}
      className={
        "side-item" +
        (p.activePath === path ? " active" : "") +
        (dropId === key ? " drop-target" : "")
      }
      onClick={() => p.onNavigate(path)}
      title={path}
      {...dnd}
    >
      {icon}
      <span className="side-label">{label}</span>
      {extra}
    </div>
  );

  return (
    <aside className="sidebar">
      <div className="side-section">
        <div className="side-title">Sistema</div>
        {item(
          "sys-storage",
          "cascade://storage",
          <PieChart size={15} strokeWidth={1.8} />,
          "Armazenamento",
        )}
        {item(
          "sys-cleaner",
          "cascade://cleaner",
          <Sparkles size={15} strokeWidth={1.8} />,
          "Limpeza",
        )}
      </div>
      <div className="side-section">
        <div className="side-title">Locais</div>
        {p.places.map((pl) =>
          item(
            pl.id,
            pl.path,
            <PlaceIcon name={pl.icon} />,
            pl.name,
            undefined,
            dropProps(
              pl.id,
              (copy, dt) => {
                if (pl.kind === "trash") p.onDropToTrash();
                else if (pl.kind === "standard") p.onDropOnPath(pl.path, copy, dt);
              },
              pl.kind === "recent",
            ),
          ),
        )}
      </div>

      <div
        className={"side-section" + (dropId === "pinned-zone" ? " drop-target" : "")}
        {...dropProps("pinned-zone", () => p.onDropToPin())}
      >
        <div className="side-title">Fixados</div>
        {p.pinned.length === 0 && (
          <div className="side-empty">Arraste ou fixe pastas aqui</div>
        )}
        {p.pinned.map((path) => {
          const fcol = p.folderColors[path];
          return item(
            "pin" + path,
            path,
            <Pin size={15} strokeWidth={1.8} style={fcol ? { color: fcol } : undefined} />,
            path.split("/").pop() || path,
            <button
              className="side-x"
              title="Desafixar"
              onClick={(e) => {
                e.stopPropagation();
                p.onUnpin(path);
              }}
            >
              <X size={12} />
            </button>,
            dropProps("pin" + path, (copy, dt) => p.onDropOnPath(path, copy, dt)),
          );
        })}
      </div>

      <div className="side-section">
        <div className="side-title">Discos</div>
        {p.drives.map((d) => {
          const pct = d.totalBytes ? Math.min(100, (d.usedBytes / d.totalBytes) * 100) : 0;
          const key = "drv" + d.mountPoint;
          return (
            <div
              key={d.mountPoint}
              className={
                "side-item drive" +
                (p.activePath === d.mountPoint ? " active" : "") +
                (dropId === key ? " drop-target" : "")
              }
              onClick={() => p.onNavigate(d.mountPoint)}
              title={`${d.device} • ${formatBytes(d.availBytes)} livres de ${formatBytes(d.totalBytes)}`}
              {...dropProps(key, (copy, dt) => p.onDropOnPath(d.mountPoint, copy, dt))}
            >
              <HardDrive size={15} strokeWidth={1.8} />
              <div className="drive-main">
                <span className="side-label">{d.name}</span>
                <div className="usage">
                  <div className="usage-bar" style={{ width: `${pct}%` }} />
                </div>
              </div>
              {d.removable && (
                <button
                  className="side-x always"
                  title="Ejetar"
                  onClick={(e) => {
                    e.stopPropagation();
                    p.onEject(d.mountPoint);
                  }}
                >
                  <Eject size={13} />
                </button>
              )}
            </div>
          );
        })}
      </div>

      <div className="side-section">
        <div className="side-title">Rede</div>
        {p.network.length === 0 && (
          <div className="side-empty">Nenhum compartilhamento montado</div>
        )}
        {p.network.map((n) =>
          item(
            "net" + n.path,
            n.path,
            <Network size={15} strokeWidth={1.8} />,
            n.name,
            <span className="badge">{n.protocol}</span>,
            dropProps("net" + n.path, (copy, dt) => p.onDropOnPath(n.path, copy, dt)),
          ),
        )}
      </div>

      <div className="side-section">
        <div className="side-title-row">
          <div className="side-title">Tags</div>
          <button
            type="button"
            className="side-add"
            title="Nova tag"
            onClick={p.onNewTag}
          >
            <Plus size={12} />
          </button>
        </div>
        {p.tags.map((tag) => {
          const key = "tag-" + tag.id;
          const tagPath = `cascade://tag/${tag.id}`;
          const count = p.tagCounts[tag.id] ?? 0;
          const custom = !DEFAULT_TAG_IDS.has(tag.id);
          return (
            <div
              key={tag.id}
              className={
                "side-item" +
                (p.activePath === tagPath ? " active" : "") +
                (dropId === key ? " drop-target" : "")
              }
              onClick={() => p.onSelectTag(tag.id)}
              title={`Tag: ${tag.name}`}
              {...dropProps(key, () => p.onDropToTag(tag.id))}
            >
              <span className="side-tag-dot" style={{ background: tag.color }} />
              <span className="side-label">{tag.name}</span>
              {count > 0 && <span className="badge">{count}</span>}
              {custom && (
                <button
                  type="button"
                  className="side-x"
                  title="Remover tag"
                  onClick={(e) => {
                    e.stopPropagation();
                    p.onDeleteTag(tag.id);
                  }}
                >
                  <X size={12} />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
