import {
  ExternalLink,
  Files,
  Folder,
  Maximize2,
  MoreHorizontal,
  Pin,
  PinOff,
  RotateCcw,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { getAssetUrl } from "../api/tauri";
import { DocBlocksView } from "./DocBlocksView";
import { FileIcon } from "./FileIcon";
import type { FilePreview, TagDef } from "../types/files";
import { formatBytes, formatDate } from "../utils/format";

interface Props {
  preview: FilePreview | null;
  pinned: boolean;
  selectedCount: number;
  selectedTotalBytes: number;
  inTrash: boolean;
  folderColor?: string;
  allTags: TagDef[];
  entryTagIds: string[];
  galleryMode?: boolean;
  canRotate?: boolean;
  rotating?: boolean;
  cacheBust: number;
  onToggleTag: (tagId: string) => void;
  onRotateLeft?: () => void;
  onMoreActions?: (ev: React.MouseEvent) => void;
  onClose: () => void;
  onQuickLook: () => void;
  onOpen: () => void;
  onOpenWith: () => void;
  onTogglePin: () => void;
  onCopy: () => void;
  onCut: () => void;
  onTrash: () => void;
  onRestore: () => void;
  onDeletePermanently: () => void;
}

export function PreviewPanel({
  preview,
  pinned,
  selectedCount,
  selectedTotalBytes,
  inTrash,
  folderColor,
  allTags,
  entryTagIds,
  galleryMode = false,
  canRotate = false,
  rotating = false,
  cacheBust,
  onToggleTag,
  onRotateLeft,
  onMoreActions,
  onClose,
  onQuickLook,
  onOpen,
  onOpenWith,
  onTogglePin,
  onCopy,
  onCut,
  onTrash,
  onRestore,
  onDeletePermanently,
}: Props) {
  const [width, setWidth] = useState<number>(() => {
    const n = Number(localStorage.getItem("cascade-preview-width"));
    return Number.isFinite(n) && n >= 240 && n <= 720 ? n : 300;
  });

  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    setVideoFailed(false);
  }, [preview?.entry.path, preview?.mediaUrl]);

  useEffect(() => {
    localStorage.setItem("cascade-preview-width", String(width));
  }, [width]);

  const startResize = (startX: number) => {
    const initial = width;
    const onMove = (ev: PointerEvent) => {
      setWidth(Math.max(240, Math.min(720, initial + (startX - ev.clientX))));
    };
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  return (
    <aside className="preview" style={{ width }}>
      <div
        className="preview-resizer"
        title="Arraste para redimensionar (duplo clique reseta)"
        onPointerDown={(e) => {
          e.stopPropagation();
          startResize(e.clientX);
        }}
        onDoubleClick={() => setWidth(300)}
      />
      <div className="preview-head">
        <span>Pré-visualização</span>
        <div>
          <button
            className="icon-btn sm"
            onClick={onQuickLook}
            title="Quick Look (Espaço)"
            disabled={!preview || selectedCount > 1}
          >
            <Maximize2 size={13} />
          </button>
          <button className="icon-btn sm" onClick={onClose} title="Fechar painel">
            <X size={14} />
          </button>
        </div>
      </div>

      {selectedCount > 1 ? (
        <>
          <div className="preview-body">
            <div className="multi-summary">
              <Files size={56} strokeWidth={1.3} />
              <strong>{selectedCount} itens selecionados</strong>
              <span>{formatBytes(selectedTotalBytes)}</span>
            </div>
          </div>
          <div className="preview-actions">
            {inTrash ? (
              <>
                <button className="btn primary" onClick={onRestore}>
                  <RotateCcw size={14} /> Restaurar
                </button>
                <button className="btn danger" onClick={onDeletePermanently}>
                  <Trash2 size={14} /> Excluir
                </button>
              </>
            ) : (
              <>
                <button className="btn" onClick={onCopy}>Copiar</button>
                <button className="btn" onClick={onCut}>Recortar</button>
                <button className="btn danger" onClick={onTrash} title="Mover para a Lixeira">
                  <Trash2 size={14} />
                </button>
              </>
            )}
          </div>
        </>
      ) : !preview ? (
        <div className="preview-empty">Selecione um item para visualizar</div>
      ) : (
        <>
          <div className="preview-body">
            {(() => {
              const ver = `${preview.entry.modified ?? 0}-${preview.entry.size}-${cacheBust}`;
              if (galleryMode) {
                return (
                  <div className="preview-compact-head">
                    <FileIcon
                      entry={preview.entry}
                      size={44}
                      thumb
                      folderColor={folderColor}
                      cacheBust={cacheBust}
                    />
                    <div className="preview-compact-meta">
                      <div className="preview-name compact">{preview.entry.name}</div>
                      <div className="preview-compact-sub">
                        {preview.entry.kind}
                        {!preview.entry.isDir ? ` • ${formatBytes(preview.entry.size)}` : ""}
                      </div>
                    </div>
                  </div>
                );
              }
              return (
                <>
                  {preview.entry.category === "image" && (
                    <img
                      key={preview.entry.path + ver}
                      className="preview-img"
                      src={getAssetUrl(preview.entry.path, ver)}
                      alt=""
                      onClick={onQuickLook}
                    />
                  )}
                  {preview.entry.category === "psd" && preview.previewImagePath && (
                    <img
                      key={preview.previewImagePath + ver}
                      className="preview-img preview-alpha"
                      src={getAssetUrl(preview.previewImagePath, ver)}
                      alt={preview.entry.name}
                      onClick={onQuickLook}
                    />
                  )}
                  {preview.entry.category === "video" &&
                    (videoFailed && preview.previewImagePath ? (
                      <div className="preview-video-fallback">
                        <img
                          className="preview-img"
                          src={getAssetUrl(preview.previewImagePath, ver)}
                          alt={preview.entry.name}
                          onClick={onQuickLook}
                        />
                        <button type="button" className="btn sm" onClick={onOpen}>
                          <ExternalLink size={13} /> Abrir no player
                        </button>
                      </div>
                    ) : (
                      <video
                        key={preview.entry.path + ver}
                        className="preview-video"
                        src={preview.mediaUrl ?? getAssetUrl(preview.entry.path, ver)}
                        poster={
                          preview.previewImagePath
                            ? getAssetUrl(preview.previewImagePath, ver)
                            : undefined
                        }
                        controls
                        preload="metadata"
                        playsInline
                        onError={() => setVideoFailed(true)}
                      />
                    ))}
                  {preview.entry.category === "audio" && (
                    <div className="preview-audio-box">
                      <FileIcon entry={preview.entry} size={64} cacheBust={cacheBust} />
                      <audio
                        key={preview.entry.path + ver}
                        className="preview-audio"
                        src={preview.mediaUrl ?? getAssetUrl(preview.entry.path, ver)}
                        controls
                        preload="metadata"
                      />
                    </div>
                  )}
                  {preview.pdfPreviewPath && (
                    <img
                      key={preview.pdfPreviewPath + ver}
                      className="preview-img preview-page"
                      src={getAssetUrl(preview.pdfPreviewPath, ver)}
                      alt=""
                      onClick={onQuickLook}
                    />
                  )}
                  {preview.docBlocks && preview.docBlocks.length > 0 && (
                    <div className="preview-doc" onClick={onQuickLook}>
                      <DocBlocksView blocks={preview.docBlocks} compact />
                    </div>
                  )}
                  {preview.entry.isDir && (
                    <div className="preview-folder">
                      <Folder
                        size={72}
                        className={"ic-folder" + (folderColor ? " custom-color" : "")}
                        style={folderColor ? { color: folderColor } : undefined}
                        fill="currentColor"
                        strokeWidth={1}
                      />
                      <span>{preview.childCount ?? 0} itens</span>
                    </div>
                  )}
                  {preview.textContent != null && (
                    <pre className="preview-text">{preview.textContent.slice(0, 4000)}</pre>
                  )}
                  {!preview.entry.isDir &&
                    preview.entry.category !== "image" &&
                    preview.entry.category !== "video" &&
                    preview.entry.category !== "audio" &&
                    !(preview.entry.category === "psd" && preview.previewImagePath) &&
                    !preview.pdfPreviewPath &&
                    !(preview.docBlocks && preview.docBlocks.length > 0) &&
                    preview.textContent == null && (
                      <div className="preview-file-icon" onClick={onQuickLook}>
                        <FileIcon entry={preview.entry} size={84} cacheBust={cacheBust} />
                      </div>
                    )}
                  <div className="preview-name">{preview.entry.name}</div>
                </>
              );
            })()}
            <div className="details">
              <div className="details-title">Detalhes</div>
              <dl>
                <dt>Tipo</dt>
                <dd>{preview.entry.kind}</dd>
                {!preview.entry.isDir && (
                  <>
                    <dt>Tamanho</dt>
                    <dd>{formatBytes(preview.entry.size)}</dd>
                  </>
                )}
                {preview.pdfPageCount != null && (
                  <>
                    <dt>Páginas</dt>
                    <dd>{preview.pdfPageCount}</dd>
                  </>
                )}
                {preview.imageWidth && (
                  <>
                    <dt>Dimensões</dt>
                    <dd>
                      {preview.imageWidth} × {preview.imageHeight} px
                    </dd>
                  </>
                )}
                <dt>Formato</dt>
                <dd>{preview.mimeGuess}</dd>
                <dt>Modificado</dt>
                <dd>{formatDate(preview.entry.modified)}</dd>
              </dl>
            </div>
            {!inTrash && allTags.length > 0 && (
              <div className="details preview-tags">
                <div className="details-title">Tags</div>
                {entryTagIds.length > 0 && (
                  <div className="preview-tag-chips">
                    {entryTagIds.map((tid) => {
                      const tag = allTags.find((t) => t.id === tid);
                      if (!tag) return null;
                      return (
                        <button
                          key={tid}
                          type="button"
                          className="preview-tag-chip"
                          onClick={() => onToggleTag(tid)}
                          title="Clique para remover tag"
                        >
                          <span className="tag-dot" style={{ background: tag.color }} />
                          <span>{tag.name}</span>
                          <X size={11} />
                        </button>
                      );
                    })}
                  </div>
                )}
                <div className="ctx-swatches">
                  {allTags.map((tag) => {
                    const active = entryTagIds.includes(tag.id);
                    return (
                      <button
                        key={tag.id}
                        type="button"
                        className={"ctx-swatch" + (active ? " active" : "")}
                        style={{ background: tag.color }}
                        title={
                          active ? `Remover tag ${tag.name}` : `Adicionar tag ${tag.name}`
                        }
                        onClick={() => onToggleTag(tag.id)}
                      />
                    );
                  })}
                </div>
              </div>
            )}
          </div>
          {galleryMode && !inTrash ? (
            <div className="gallery-quick-actions">
              <button
                type="button"
                className="gallery-qa-btn"
                disabled={!canRotate || rotating}
                onClick={onRotateLeft}
                title="Girar 90° para a esquerda"
              >
                <RotateCcw size={16} />
                <span>{rotating ? "Girando…" : "Girar"}</span>
              </button>
              <button
                type="button"
                className="gallery-qa-btn"
                onClick={onOpen}
                title="Abrir no aplicativo padrão"
              >
                <ExternalLink size={16} />
                <span>Abrir</span>
              </button>
              <button
                type="button"
                className="gallery-qa-btn"
                onClick={(ev) => onMoreActions?.(ev)}
                title="Mais ações"
              >
                <MoreHorizontal size={16} />
                <span>Mais…</span>
              </button>
            </div>
          ) : (
            <div className="preview-actions">
              {inTrash ? (
                <>
                  <button className="btn primary" onClick={onRestore}>
                    <RotateCcw size={14} /> Restaurar
                  </button>
                  <button className="btn danger" onClick={onDeletePermanently}>
                    <Trash2 size={14} /> Excluir
                  </button>
                </>
              ) : (
                <>
                  <button className="btn primary" onClick={onOpen}>
                    Abrir
                  </button>
                  <button className="btn" onClick={onOpenWith}>
                    Abrir com…
                  </button>
                  {preview.entry.isDir && (
                    <button
                      className="btn icon-only"
                      onClick={onTogglePin}
                      title={pinned ? "Desafixar" : "Fixar"}
                    >
                      {pinned ? <PinOff size={14} /> : <Pin size={14} />}
                    </button>
                  )}
                </>
              )}
            </div>
          )}
        </>
      )}
    </aside>
  );
}
