# Flathub Submission Guide (`io.github.andremporto.cascade-files`)

Este diretório contém os arquivos preparados para submeter o **Cascade** ao **Flathub** (`github.com/flathub/flathub`).

> A pasta `packaging/flatpak/` continua intacta para os builds locais/CI de `.flatpak` via `./packaging/flatpak/build-flatpak.sh`.

## 1. Gerar as fontes offline (`cargo-sources.json` e `node-sources.json`)

O Flathub compila **sem acesso à internet**, então todas as dependências do Rust (`Cargo.lock`) e do Node (`package-lock.json`) precisam ser declaradas em JSON:

```bash
# Instalar os geradores oficiais do Flathub (em ambiente Python isolado)
python3 -m pip install --user pipx
pipx install git+https://github.com/flatpak/flatpak-builder-tools.git#subdirectory=cargo
pipx install git+https://github.com/flatpak/flatpak-builder-tools.git#subdirectory=node

# Na raiz do repositório cascade-files:
flatpak-cargo-generator src-tauri/Cargo.lock -o packaging/flathub/cargo-sources.json
flatpak-node-generator npm package-lock.json -o packaging/flathub/node-sources.json
```

## 2. Validar antes de abrir o PR

```bash
# Validar AppStream Metainfo
appstreamcli validate --pedantic packaging/flathub/io.github.andremporto.cascade-files.metainfo.xml

# Validar manifesto com o linter oficial do Flathub
flatpak run --command=flatpak-builder-lint org.flatpak.Builder manifest packaging/flathub/io.github.andremporto.cascade-files.yml
```

*(Nota: o linter do Flathub só passará 100% depois que `cargo-sources.json` e `node-sources.json` estiverem gerados na pasta.)*

## 3. Abrir o Pull Request no Flathub

1. Faça fork de **`https://github.com/flathub/flathub`** (marcando apenas a branch `new-pr` ou clonando o fork).
2. Crie uma branch a partir de `new-pr`:
   ```bash
   git checkout -b io.github.andremporto.cascade-files origin/new-pr
   ```
3. Copie para a raiz do fork do Flathub:
   - `packaging/flathub/io.github.andremporto.cascade-files.yml`
   - `packaging/flathub/cargo-sources.json`
   - `packaging/flathub/node-sources.json`
4. Faça commit e push para o seu fork, e abra o **Pull Request** contra `flathub/flathub` (branch base: `new-pr`).
5. Na descrição do PR, explique brevemente que `--filesystem=host` é necessário porque o **Cascade** é um gerenciador de arquivos desktop completo.
