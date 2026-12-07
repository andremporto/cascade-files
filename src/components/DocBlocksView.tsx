import type { DocBlock } from "../types/files";

interface Props {
  blocks: DocBlock[];
  compact?: boolean;
}

export function DocBlocksView({ blocks, compact = false }: Props) {
  const list = compact ? blocks.slice(0, 14) : blocks;
  return (
    <div className={"doc" + (compact ? " compact" : "")}>
      {list.map((b, i) => {
        if (b.kind === "heading") {
          const lvl = Math.min(3, b.level ?? 1);
          const cls = "doc-h doc-h" + lvl;
          return lvl === 1 ? (
            <h1 key={i} className={cls}>{b.text}</h1>
          ) : lvl === 2 ? (
            <h2 key={i} className={cls}>{b.text}</h2>
          ) : (
            <h3 key={i} className={cls}>{b.text}</h3>
          );
        }
        if (b.kind === "list") {
          return (
            <div key={i} className="doc-li">
              <span>•</span>
              <span>{b.text}</span>
            </div>
          );
        }
        if (b.kind === "table" && b.rows) {
          return (
            <table key={i} className="doc-table">
              <tbody>
                {b.rows.map((row, r) => (
                  <tr key={r}>
                    {row.map((cell, c) => (
                      <td key={c}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          );
        }
        return (
          <p key={i} className="doc-p">
            {b.text}
          </p>
        );
      })}
    </div>
  );
}
