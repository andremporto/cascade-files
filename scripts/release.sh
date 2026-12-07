#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 1 ]]; then
  echo "Uso: $0 <nova-versao>  (ex.: $0 0.2.0)" >&2
  exit 1
fi

VERSION="${1#v}"
if [[ ! "$VERSION" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
  echo "Versão inválida: '$VERSION'. Use formato X.Y.Z (ex.: 0.2.0)." >&2
  exit 1
fi

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TODAY="$(date +%F)"

node -e '
const fs = require("fs");
const path = require("path");
const root = process.argv[1];
const ver = process.argv[2];
const today = process.argv[3];

const pkgPath = path.join(root, "package.json");
const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
pkg.version = ver;
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");

const tauriPath = path.join(root, "src-tauri/tauri.conf.json");
const tauri = JSON.parse(fs.readFileSync(tauriPath, "utf8"));
tauri.version = ver;
fs.writeFileSync(tauriPath, JSON.stringify(tauri, null, 2) + "\n");

const cargoPath = path.join(root, "src-tauri/Cargo.toml");
let cargo = fs.readFileSync(cargoPath, "utf8");
cargo = cargo.replace(/^version = ".*"$/m, `version = "${ver}"`);
fs.writeFileSync(cargoPath, cargo);

const metaPath = path.join(root, "packaging/flatpak/com.cascade.files.metainfo.xml");
let meta = fs.readFileSync(metaPath, "utf8");
if (!meta.includes(`version="${ver}"`)) {
  meta = meta.replace(
    "<releases>\n",
    `<releases>\n    <release version="${ver}" date="${today}"/>\n`
  );
  fs.writeFileSync(metaPath, meta);
}

for (const name of ["README.md", "README.pt-BR.md", "README.es.md", "README.zh-CN.md", "README.ru.md"]) {
  const readmePath = path.join(root, name);
  if (fs.existsSync(readmePath)) {
    const updated = fs.readFileSync(readmePath, "utf8").replace(/Cascade_\d+\.\d+\.\d+_/g, `Cascade_${ver}_`);
    fs.writeFileSync(readmePath, updated);
  }
}
' "$ROOT_DIR" "$VERSION" "$TODAY"

echo "Versão atualizada para $VERSION em package.json, Cargo.toml, tauri.conf.json, metainfo.xml e READMEs."
echo ""
echo "Próximos passos:"
echo "  git diff"
echo "  git add -A && git commit -m \"release: v$VERSION\""
echo "  git tag \"v$VERSION\""
echo "  git push origin main --tags"
echo ""
echo "O GitHub Actions (.github/workflows/release.yml) vai compilar e publicar .deb, .AppImage, .flatpak e SHA256SUMS.txt automaticamente."
