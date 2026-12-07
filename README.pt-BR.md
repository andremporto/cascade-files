<div align="center">

<img src="src-tauri/icons/128x128@2x.png" alt="Cascade" width="76" />

# Cascade
### Gerenciador de Arquivos em Colunas Estilo Finder para Linux

<p align="center">
  <img src="docs/media/social-preview.png" alt="Cascade — Gerenciador de Arquivos para Linux" width="100%" />
</p>

<p align="center">
  <a href="README.md">English</a> · <b>Português (BR)</b> · <a href="README.es.md">Español</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ru.md">Русский</a>
</p>

<p align="center">
  <b>Gerenciador de arquivos desktop rápido, limpo e extremamente confortável de usar no Linux, construído com Tauri v2, Rust e React.</b><br>
  Feito para oferecer leitura cristalina, navegação profunda sem perder o contexto, pré-visualização instantânea e transferências sem travamentos no Ubuntu / GNOME / Wayland.
</p>

<p align="center">
  <a href="https://github.com/andremporto/cascade-files/releases/latest"><img src="https://img.shields.io/badge/Release-v0.1.0-1F1E1C?style=flat-square" height="22" alt="Release" /></a>
  <img src="https://img.shields.io/badge/Plataforma-Linux%20%7C%20GNOME%20%7C%20Wayland-4C7BD9?style=flat-square&logo=linux&logoColor=white" height="22" alt="Plataforma" />
  <img src="https://img.shields.io/badge/Stack-Tauri%20v2%20%2B%20Rust%20%2B%20React-E05A4F?style=flat-square&logo=rust&logoColor=white" height="22" alt="Stack" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/Licença-MIT-2FA86E?style=flat-square" height="22" alt="Licença" /></a>
</p>

</div>

---

## 💡 Por que usar o Cascade?

A maioria dos gerenciadores de arquivos no Linux obriga você a ficar indo e voltando entre pastas, abrir programas pesados só para conferir um arquivo ou travar a janela inteira ao copiar pastas grandes para um HD externo.

**O Cascade resolve esses problemas com uma interface limpa, de ótima visualização e focada em produtividade:**
- **Navegação profunda sem se perder:** As **Colunas Miller** mantêm todo o caminho aberto lado a lado, com rolagem suave e controle total pelo teclado.
- **Pré-visualização instantânea (`Espaço`):** O **Quick Look** embutido abre imagens, vídeos, áudios, PDFs, DOCX/ODT, PSDs e código na hora, sem depender de outros aplicativos.
- **Cópias grandes sem congelar:** Transferências pesadas para pendrives e HDs USB rodam em segundo plano em blocos, com cartão de progresso, velocidade em tempo real e botão **Cancelar**.
- **Visão clara do disco e limpeza rápida:** Acompanhe o uso de armazenamento por categoria e libere espaço com segurança em poucos cliques.

<p align="center">
  <b>Ir para:</b>
  <a href="#preview">🎬 Demonstração</a> ·
  <a href="#gallery">📸 Galeria</a> ·
  <a href="#features">✨ Recursos</a> ·
  <a href="#installation">📦 Instalação</a> ·
  <a href="#shortcuts">⌨️ Atalhos</a> ·
  <a href="#privacy">🔒 Privacidade</a>
</p>

---

<a id="preview"></a>
## 🎬 Demonstração

<p align="center">
  <img src="docs/media/demo.gif" alt="Demonstração do Cascade — Colunas Miller, Armazenamento, Limpeza e Modo Escuro" width="100%" />
</p>

---

<a id="gallery"></a>
## 📸 Galeria de Telas

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/media/01-miller-columns.png" alt="Colunas Miller e Pré-visualização" width="100%" />
      <br /><sub><b>Colunas Miller, Tags e Pré-visualização</b> — Visual limpo e de alto contraste</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/media/02-storage-overview.png" alt="Visão de Armazenamento" width="100%" />
      <br /><sub><b>Armazenamento</b> — Gráfico Donut por Categoria e Discos Externos</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/media/03-system-cleaner.png" alt="Limpeza do Sistema" width="100%" />
      <br /><sub><b>Limpeza</b> — Remoção Segura do Usuário e Opções Administrativas</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/media/04-dark-gallery.png" alt="Modo Escuro e Modo Galeria" width="100%" />
      <br /><sub><b>Modo Galeria e Tema Escuro</b> — Tira de Miniaturas e Ações Rápidas</sub>
    </td>
  </tr>
</table>

---

<a id="features"></a>
## ✨ Principais Recursos

| Recurso | Descrição |
| :--- | :--- |
| **4 Modos de Visualização** | Alterne entre **Ícones** (`Ctrl+1`), **Lista** (`Ctrl+2`), **Colunas Miller** (`Ctrl+3`) e **Galeria** (`Ctrl+4`). |
| **Quick Look (`Espaço`)** | Pré-visualização instantânea de imagens, vídeos (via streaming HTTP Range), áudios, PDFs, DOCX/ODT, PSD e código-fonte. |
| **Tags e Cores de Pastas** | 7 tags coloridas estilo Finder (além de tags personalizadas) e coloração individual de pastas pelo menu de contexto. |
| **Armazenamento** | Gráfico donut em SVG com 6 categorias (`Aplicativos`, `Imagens`, `Documentos`, `Vídeos`, `Áudios`, `Sistema e Outros`) e detecção dinâmica de pendrives/HDs externos. |
| **Limpeza do Sistema** | Limpeza sem senha para Lixeira, miniaturas, caches de apps/Flatpak e `/tmp`, além de cache APT e logs do `journalctl` com confirmação única via `pkexec`. |
| **Transferências Assíncronas** | Cópia e movimentação em blocos em segundo plano com cartão de progresso, velocidade e botão **Cancelar**. |
| **Barra de Caminho Editável** | Clique no espaço vazio da barra (ou `Ctrl+L`) para digitar/colar caminhos, ou copie o caminho atual em um clique (`Ctrl+Shift+C`). |
| **Abas, Arrastar e Soltar e Clipboard** | Abas reordenáveis, sincronização nativa com a área de transferência GTK3/GNOME e arrastar e soltar entre colunas, barra lateral e Lixeira. |
| **Modos Claro e Escuro** | Visual claro suave pensado para longas jornadas de trabalho e tema escuro elegante com excelente legibilidade. |

---

<a id="installation"></a>
## 📦 Instalação

Baixe o pacote ideal para a sua distribuição Linux na página de [**Releases**](https://github.com/andremporto/cascade-files/releases/latest):

### 1. Debian / Ubuntu / Linux Mint / Pop!_OS (`.deb`)
```bash
sudo apt install ./Cascade_0.1.0_amd64.deb
```

### 2. Flatpak Universal (`.flatpak`)
```bash
flatpak install --user ./Cascade_0.1.0_x86_64.flatpak
flatpak run com.cascade.files
```

### 3. AppImage Portátil (`.AppImage`)
```bash
chmod +x ./Cascade_0.1.0_amd64.AppImage
./Cascade_0.1.0_amd64.AppImage
```

> Você pode verificar a integridade dos downloads com `sha256sum -c SHA256SUMS.txt` usando o arquivo anexado na Release.

---

<a id="shortcuts"></a>
## ⌨️ Atalhos de Teclado

| Atalho | Ação |
| :--- | :--- |
| `Ctrl+1` / `2` / `3` / `4` | Alternar entre Ícones, Lista, Colunas e Galeria |
| `Espaço` | Abrir / fechar Quick Look |
| `Ctrl+T` / `Ctrl+W` | Nova aba / Fechar aba atual |
| `Ctrl+L` | Editar ou copiar barra de caminho |
| `Ctrl+Shift+C` | Copiar caminho do item ou pasta atual |
| `Ctrl+F` | Focar na busca (pasta atual ou computador inteiro) |
| `Ctrl+H` | Mostrar / ocultar arquivos ocultos |
| `Ctrl+Shift+N` | Criar nova pasta |
| `F2` / `Del` | Renomear / Mover para a Lixeira |
| `Alt+←` / `Alt+→` | Voltar / Avançar no histórico |

---

<details>
<summary>🛠️ <b>Compilar do Código-Fonte (para desenvolvedores)</b></summary>

<br />

**Pré-requisitos:** Node.js 22+, Rust (stable), `libwebkit2gtk-4.1-dev`, `libgtk-3-dev`, `ffmpeg` e `poppler-utils`.

```bash
git clone https://github.com/andremporto/cascade-files.git
cd cascade-files
npm install
cargo test --manifest-path src-tauri/Cargo.toml
npm run tauri build -- --bundles deb,appimage
./packaging/flatpak/build-flatpak.sh
```

</details>

---

<a id="privacy"></a>
## 🔒 Privacidade e Funcionamento Local

- **100% Local e Offline:** zero telemetria, zero rastreamento, zero requisições externas.
- Todas as preferências (tags, cores de pastas, fixados, janela) ficam salvas exclusivamente em `~/.config/cascade-files/`.

---

<div align="center">
  <sub>© 2026 <strong>Cascade</strong> · Licença MIT</sub><br>
  <sub>Desenvolvido por <a href="https://andreporto.vercel.app/" target="_blank">André Porto</a></sub>
</div>
