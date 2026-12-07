#!/usr/bin/env bash
# Instala o ícone e o atalho .desktop do Cascade para o usuário atual (sem sudo).
# Uso: packaging/install-desktop.sh [caminho-do-binario]
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
EXEC_PATH="${1:-$HERE/../src-tauri/target/release/cascade-files}"
EXEC_PATH="$(readlink -f "$EXEC_PATH")"

if [[ ! -x "$EXEC_PATH" ]]; then
  echo "Binário não encontrado: $EXEC_PATH" >&2
  echo "Rode 'npm run tauri build' antes (ou passe o caminho do binário)." >&2
  exit 1
fi

ICON_DIR="$HOME/.local/share/icons/hicolor/scalable/apps"
APP_DIR="$HOME/.local/share/applications"
mkdir -p "$ICON_DIR" "$APP_DIR"

cp "$HERE/cascade-files.svg" "$ICON_DIR/cascade-files.svg"
sed "s|@EXEC@|$EXEC_PATH|" "$HERE/cascade-files.desktop" > "$APP_DIR/cascade-files.desktop"
chmod +x "$APP_DIR/cascade-files.desktop"

command -v update-desktop-database >/dev/null && update-desktop-database "$APP_DIR" || true
command -v gtk-update-icon-cache >/dev/null && gtk-update-icon-cache -q "$HOME/.local/share/icons/hicolor" || true

echo "Cascade instalado em $APP_DIR/cascade-files.desktop"
