import {
  ArrowUp,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Columns3,
  Copy,
  Eye,
  EyeOff,
  FolderPlus,
  GalleryThumbnails,
  Globe,
  LayoutGrid,
  List,
  Minus,
  Moon,
  PanelRight,
  Plus,
  RotateCw,
  Search,
  Settings,
  Sun,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type RefObject } from "react";
import type { SearchScope, SortState, TagDef, ThemeMode, ViewMode } from "../types/files";
import { buildBreadcrumbs } from "../utils/format";

interface Props {
  home: string;
  activePath: string;
  canBack: boolean;
  canForward: boolean;
  canNewFolder: boolean;
  showHidden: boolean;
  showPreview: boolean;
  theme: ThemeMode;
  viewMode: ViewMode;
  iconScale: number;
  fontSize: number;
  sort: SortState;
  onViewMode: (m: ViewMode) => void;
  onIconScale: (n: number) => void;
  onFontSize: (n: number) => void;
  onSetSort: (s: SortState) => void;
  search: string;
  searchScope: SearchScope;
  searchRef: RefObject<HTMLInputElement | null>;
  tags?: TagDef[];
  copyTargetPath: string;
  pathEditTrigger: number;
  onCopyPath: (path: string) => void;
  onBack: () => void;
  onForward: () => void;
  onUp: () => void;
  onRefresh: () => void;
  onNavigate: (path: string) => void;
  onDropOnPath: (destPath: string, copy: boolean, dt?: DataTransfer) => void;
  onSearch: (v: string) => void;
  onSearchScope: (s: SearchScope) => void;
  onNewFolder: () => void;
  onToggleHidden: () => void;
  onTogglePreview: () => void;
  onToggleTheme: () => void;
}

const ICON_LABELS = ["Pequeno", "Normal", "Grande", "Extra"];

const SORT_OPTIONS: [string, SortState][] = [
  ["A–Z", { key: "name", asc: true }],
  ["Z–A", { key: "name", asc: false }],
  ["Última modificação", { key: "modified", asc: false }],
  ["Primeira modificação", { key: "modified", asc: true }],
  ["Tamanho", { key: "size", asc: false }],
  ["Tipo", { key: "kind", asc: true }],
];

export function TopBar(p: Props) {
  const rawCrumbs = buildBreadcrumbs(p.home, p.activePath);
  const crumbs =
    p.activePath === "cascade://storage"
      ? [{ label: "Armazenamento", path: p.activePath }]
      : p.activePath === "cascade://cleaner"
        ? [{ label: "Limpeza", path: p.activePath }]
        : p.activePath.startsWith("cascade://tag/") && rawCrumbs.length
          ? [
              {
                label:
                  "Tag: " +
                  (p.tags?.find((t) => t.id === p.activePath.slice("cascade://tag/".length))
                    ?.name ?? "Tag"),
                path: p.activePath,
              },
            ]
          : rawCrumbs;
  const [dropPath, setDropPath] = useState<string | null>(null);
  const [popOpen, setPopOpen] = useState(false);
  const [scopeOpen, setScopeOpen] = useState(false);
  const [editingPath, setEditingPath] = useState(false);
  const [pathDraft, setPathDraft] = useState(p.activePath);
  const [copiedNow, setCopiedNow] = useState(false);
  const popRef = useRef<HTMLDivElement>(null);
  const scopeRef = useRef<HTMLDivElement>(null);
  const pathInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!editingPath) setPathDraft(p.activePath);
  }, [p.activePath, editingPath]);

  useEffect(() => {
    if (p.pathEditTrigger === 0) return;
    setPathDraft(p.activePath.startsWith("cascade://") ? p.home : p.activePath);
    setEditingPath(true);
  }, [p.pathEditTrigger, p.activePath, p.home]);

  useEffect(() => {
    if (!editingPath) return;
    const id = window.setTimeout(() => {
      pathInputRef.current?.focus();
      pathInputRef.current?.select();
    }, 0);
    return () => window.clearTimeout(id);
  }, [editingPath]);

  useEffect(() => {
    const clear = () => setDropPath(null);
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

  useEffect(() => {
    if (!popOpen && !scopeOpen) return;
    const onDown = (e: MouseEvent) => {
      if (popOpen && !popRef.current?.contains(e.target as Node)) setPopOpen(false);
      if (scopeOpen && !scopeRef.current?.contains(e.target as Node)) setScopeOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPopOpen(false);
        setScopeOpen(false);
      }
    };
    window.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [popOpen, scopeOpen]);

  return (
    <header className="topbar">
      <div className="nav-group">
        <button className="icon-btn" disabled={!p.canBack} onClick={p.onBack} title="Voltar (Alt+←)">
          <ChevronLeft size={18} />
        </button>
        <button className="icon-btn" disabled={!p.canForward} onClick={p.onForward} title="Avançar (Alt+→)">
          <ChevronRight size={18} />
        </button>
        <button className="icon-btn" onClick={p.onUp} title="Subir um nível">
          <ArrowUp size={16} />
        </button>
        <button className="icon-btn" onClick={p.onRefresh} title="Atualizar (F5)">
          <RotateCw size={15} />
        </button>
      </div>
      <nav
        className={"breadcrumb" + (editingPath ? " editing" : "")}
        title={
          editingPath || p.activePath.startsWith("cascade://")
            ? undefined
            : "Clique no espaço vazio ou Ctrl+L para editar/copiar o caminho"
        }
        onClick={(e) => {
          if (editingPath || p.activePath.startsWith("cascade://")) return;
          if (e.target === e.currentTarget) {
            setPathDraft(p.activePath);
            setEditingPath(true);
          }
        }}
      >
        {editingPath ? (
          <input
            ref={pathInputRef}
            className="path-input"
            value={pathDraft}
            aria-label="Caminho da pasta"
            onChange={(e) => setPathDraft(e.target.value)}
            onBlur={() => setEditingPath(false)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                const target = pathDraft.trim();
                setEditingPath(false);
                if (target) p.onNavigate(target);
              } else if (e.key === "Escape") {
                setEditingPath(false);
              }
            }}
          />
        ) : (
          <>
            {crumbs.map((c, i) => {
              const virtual = c.path.startsWith("cascade://");
              return (
                <span key={c.path} className="crumb-wrap">
                  {i > 0 && <ChevronRight size={12} className="crumb-sep" />}
                  <button
                    className={
                      "crumb" +
                      (i === crumbs.length - 1 ? " current" : "") +
                      (dropPath === c.path ? " drop-target" : "")
                    }
                    onClick={() => p.onNavigate(c.path)}
                    onDragOver={(e) => {
                      if (virtual) return;
                      e.preventDefault();
                      e.dataTransfer.dropEffect = e.ctrlKey ? "copy" : "move";
                      setDropPath(c.path);
                    }}
                    onDragLeave={(e) => {
                      const rel = e.relatedTarget as Node | null;
                      if (rel && e.currentTarget.contains(rel)) return;
                      setDropPath((d) => (d === c.path ? null : d));
                    }}
                    onDrop={(e) => {
                      if (virtual) return;
                      e.preventDefault();
                      setDropPath(null);
                      p.onDropOnPath(c.path, e.ctrlKey, e.dataTransfer);
                    }}
                  >
                    {c.label}
                  </button>
                </span>
              );
            })}
            {!p.activePath.startsWith("cascade://") && (
              <button
                type="button"
                className={"crumb-copy-btn" + (copiedNow ? " copied" : "")}
                title={`Copiar caminho (${p.copyTargetPath})`}
                aria-label="Copiar caminho"
                onClick={(e) => {
                  e.stopPropagation();
                  p.onCopyPath(p.copyTargetPath);
                  setCopiedNow(true);
                  window.setTimeout(() => setCopiedNow(false), 1400);
                }}
              >
                {copiedNow ? <Check size={12} /> : <Copy size={12} />}
              </button>
            )}
          </>
        )}
      </nav>
      <div className="search-box">
        <div className="search-scope-wrap" ref={scopeRef}>
          <button
            type="button"
            className={"search-scope-btn" + (p.searchScope === "computer" ? " global" : "")}
            title={
              p.searchScope === "computer"
                ? "Escopo: Todo o computador (clique para alternar)"
                : "Escopo: Nesta pasta (clique para alternar)"
            }
            onClick={() => setScopeOpen((o) => !o)}
          >
            {p.searchScope === "computer" ? <Globe size={13} /> : <Search size={13} />}
            <ChevronDown size={10} />
          </button>
          {scopeOpen && (
            <div className="search-scope-popover">
              <div className="pop-title">Onde buscar</div>
              <button
                type="button"
                className={"pop-radio" + (p.searchScope === "folder" ? " active" : "")}
                onClick={() => {
                  p.onSearchScope("folder");
                  setScopeOpen(false);
                  p.searchRef.current?.focus();
                }}
              >
                <span className="pop-dot">
                  {p.searchScope === "folder" ? <Check size={12} /> : null}
                </span>
                <span>Nesta pasta</span>
              </button>
              <button
                type="button"
                className={"pop-radio" + (p.searchScope === "computer" ? " active" : "")}
                onClick={() => {
                  p.onSearchScope("computer");
                  setScopeOpen(false);
                  p.searchRef.current?.focus();
                }}
              >
                <span className="pop-dot">
                  {p.searchScope === "computer" ? <Check size={12} /> : null}
                </span>
                <span>Todo o computador</span>
              </button>
            </div>
          )}
        </div>
        <input
          ref={p.searchRef}
          value={p.search}
          placeholder={
            p.searchScope === "computer" ? "Buscar no computador…" : "Buscar nesta pasta…"
          }
          onChange={(e) => p.onSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              p.onSearch("");
              e.currentTarget.blur();
            }
          }}
        />
        {p.search && (
          <button className="clear-btn" onClick={() => p.onSearch("")}>
            <X size={12} />
          </button>
        )}
      </div>
      <div className="nav-group">
        <div className="view-switch" role="group" aria-label="Modo de visualização">
          {([
            ["grid", <LayoutGrid size={15} />, "Ícones (Ctrl+1)"],
            ["list", <List size={15} />, "Lista (Ctrl+2)"],
            ["columns", <Columns3 size={15} />, "Colunas (Ctrl+3)"],
            ["gallery", <GalleryThumbnails size={15} />, "Galeria (Ctrl+4)"],
          ] as [ViewMode, React.ReactNode, string][]).map(([m, icon, title]) => (
            <button
              key={m}
              className={p.viewMode === m ? "active" : ""}
              aria-pressed={p.viewMode === m}
              title={title}
              onClick={() => p.onViewMode(m)}
            >
              {icon}
            </button>
          ))}
        </div>
        <div className="action-group" role="group" aria-label="Ações rápidas">
          <button
            className="icon-btn"
            disabled={!p.canNewFolder}
            onClick={p.onNewFolder}
            title="Nova pasta (Ctrl+Shift+N)"
          >
            <FolderPlus size={16} />
          </button>
          <button className="icon-btn" onClick={p.onToggleHidden} title="Arquivos ocultos (Ctrl+H)">
            {p.showHidden ? <Eye size={16} /> : <EyeOff size={16} />}
          </button>
          <button
            className={"icon-btn" + (p.showPreview ? " active" : "")}
            onClick={p.onTogglePreview}
            title="Painel de pré-visualização"
          >
            <PanelRight size={16} />
          </button>
          <button className="icon-btn" onClick={p.onToggleTheme} title="Alternar tema">
            {p.theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <div className="view-menu-wrap" ref={popRef}>
            <button
              className={"icon-btn" + (popOpen ? " active" : "")}
              title="Configurações de visualização"
              aria-label="Configurações de visualização"
              onClick={() => setPopOpen((o) => !o)}
            >
              <Settings size={16} />
            </button>
            {popOpen && (
            <div className="view-popover">
              <div className="pop-row">
                <span>Tamanho do ícone</span>
                <div className="pop-stepper">
                  <button
                    disabled={p.iconScale <= 0}
                    onClick={() => p.onIconScale(Math.max(0, p.iconScale - 1))}
                    title="Diminuir ícones"
                  >
                    <Minus size={13} />
                  </button>
                  <button
                    className="pop-val"
                    onClick={() => p.onIconScale(1)}
                    title="Restaurar tamanho padrão"
                  >
                    {ICON_LABELS[p.iconScale] ?? "Normal"}
                  </button>
                  <button
                    disabled={p.iconScale >= 3}
                    onClick={() => p.onIconScale(Math.min(3, p.iconScale + 1))}
                    title="Aumentar ícones"
                  >
                    <Plus size={13} />
                  </button>
                </div>
              </div>
              <div className="pop-row">
                <span>Tamanho da fonte</span>
                <div className="pop-stepper">
                  <button
                    disabled={p.fontSize <= 11}
                    onClick={() => p.onFontSize(Math.max(11, p.fontSize - 1))}
                    title="Diminuir fonte (Ctrl+-)"
                  >
                    <Minus size={13} />
                  </button>
                  <button
                    className="pop-val"
                    onClick={() => p.onFontSize(13)}
                    title="Restaurar 13 px (Ctrl+0)"
                  >
                    {p.fontSize} px
                  </button>
                  <button
                    disabled={p.fontSize >= 18}
                    onClick={() => p.onFontSize(Math.min(18, p.fontSize + 1))}
                    title="Aumentar fonte (Ctrl+=)"
                  >
                    <Plus size={13} />
                  </button>
                </div>
              </div>
              <div className="ctx-sep" />
              <div className="pop-title">Ordenar</div>
              {SORT_OPTIONS.map(([label, st]) => {
                const active = p.sort.key === st.key && p.sort.asc === st.asc;
                return (
                  <button
                    key={label}
                    className={"pop-radio" + (active ? " active" : "")}
                    onClick={() => p.onSetSort(st)}
                  >
                    <span className="pop-dot">{active ? <Check size={12} /> : null}</span>
                    <span>{label}</span>
                  </button>
                );
              })}
              <div className="ctx-sep" />
              <button className="pop-radio" onClick={p.onToggleHidden}>
                <span className="pop-dot">{p.showHidden ? <Check size={12} /> : null}</span>
                <span>Mostrar arquivos ocultos</span>
                <span className="ctx-hint">Ctrl+H</span>
              </button>
            </div>
          )}
          </div>
        </div>
      </div>
    </header>
  );
}
