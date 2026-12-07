<div align="center">

<img src="src-tauri/icons/128x128@2x.png" alt="Cascade" width="76" />

# Cascade
### Finder-Inspired Miller Columns File Manager for Linux

<p align="center">
  <img src="docs/media/social-preview.png" alt="Cascade — File Manager for Linux" width="100%" />
</p>

<p align="center">
  <b>English</b> · <a href="README.pt-BR.md">Português (BR)</a> · <a href="README.es.md">Español</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ru.md">Русский</a>
</p>

<p align="center">
  <b>Fast, clean, and thoughtfully crafted Linux desktop file manager built with Tauri v2, Rust, and React.</b><br>
  Designed for effortless visual clarity, deep folder navigation without losing context, instant file previews, and zero-freeze transfers on Ubuntu / GNOME / Wayland.
</p>

<p align="center">
  <a href="https://github.com/andremporto/cascade-files/releases/latest"><img src="https://img.shields.io/badge/Release-v0.1.1-1F1E1C?style=flat-square" height="22" alt="Release" /></a>
  <img src="https://img.shields.io/badge/Platform-Linux%20%7C%20GNOME%20%7C%20Wayland-4C7BD9?style=flat-square&logo=linux&logoColor=white" height="22" alt="Platform" />
  <img src="https://img.shields.io/badge/Stack-Tauri%20v2%20%2B%20Rust%20%2B%20React-E05A4F?style=flat-square&logo=rust&logoColor=white" height="22" alt="Stack" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-2FA86E?style=flat-square" height="22" alt="License" /></a>
</p>

</div>

---

## 💡 Why Cascade?

Most Linux file managers force you to jump back and forth between folders, wait on external apps just to inspect a file, or freeze the entire window when copying gigabytes to an external USB drive.

**Cascade solves this with a clean, distraction-free interface built for speed and visual comfort:**
- **Never lose context in deep folders:** Cascading **Miller Columns** keep your entire path visible side by side with fluid keyboard and mouse navigation.
- **Inspect anything in one tap (`Space`):** Built-in **Quick Look** previews images, videos, audio, PDFs, DOCX/ODT, PSDs, and code instantly—no extra windows needed.
- **Zero-freeze large transfers:** Copying or moving heavy folders to USB drives runs asynchronously in the background with a live progress card, speed readout, and instant **Cancel** button.
- **See and reclaim disk space effortlessly:** Visual storage breakdown across internal and external drives plus a safe, one-click system cache cleaner.

<p align="center">
  <b>Jump to:</b>
  <a href="#preview">🎬 Preview</a> ·
  <a href="#gallery">📸 Gallery</a> ·
  <a href="#features">✨ Features</a> ·
  <a href="#installation">📦 Installation</a> ·
  <a href="#shortcuts">⌨️ Shortcuts</a> ·
  <a href="#privacy">🔒 Privacy</a>
</p>

---

<a id="preview"></a>
## 🎬 Live Preview

<p align="center">
  <img src="docs/media/demo.gif" alt="Cascade Demo — Miller Columns, Storage Overview, System Cleaner, and Dark Mode" width="100%" />
</p>

---

<a id="gallery"></a>
## 📸 Visual Gallery

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/media/01-miller-columns.png" alt="Miller Columns & Preview" width="100%" />
      <br /><sub><b>Miller Columns, Tags &amp; Live Preview</b> — Clean High-Contrast Light Mode</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/media/02-storage-overview.png" alt="Storage Overview" width="100%" />
      <br /><sub><b>Storage Overview</b> — Category Donut &amp; External Drives</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/media/03-system-cleaner.png" alt="System Cleaner" width="100%" />
      <br /><sub><b>System Cleaner</b> — Safe User Cleanup &amp; Optional Admin Tasks</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/media/04-dark-gallery.png" alt="Dark Mode & Gallery View" width="100%" />
      <br /><sub><b>Gallery View &amp; Dark Mode</b> — Filmstrip &amp; Quick Actions</sub>
    </td>
  </tr>
</table>

---

<a id="features"></a>
## ✨ Key Features

| Feature | Description |
| :--- | :--- |
| **4 View Modes** | Switch seamlessly between **Icons** (`Ctrl+1`), **List** (`Ctrl+2`), **Miller Columns** (`Ctrl+3`), and **Gallery** (`Ctrl+4`). |
| **Quick Look (`Space`)** | Instant built-in preview for images, video (with HTTP Range streaming), audio, PDF pages, DOCX/ODT documents, PSD layers, and source code. |
| **Tags & Folder Colors** | 7 Finder-compatible color tags (plus custom tags) and per-folder color tinting via context menu. |
| **Storage Overview** | Interactive SVG donut chart with 6 categories (`Apps`, `Images`, `Documents`, `Videos`, `Audio`, `System & Other`) and live USB/external drive detection. |
| **System Cleaner** | Passwordless cleanup for Trash, thumbnails, app/Flatpak caches, and `/tmp`, plus opt-in APT cache and `journalctl` cleanup via a single `pkexec` prompt. |
| **Non-Blocking Transfers** | Multi-threaded chunked copy/move with live progress card, transfer speed, and instant **Cancel** button. |
| **Editable Path Bar** | Click empty space in the breadcrumb (or `Ctrl+L`) to type/paste paths, or copy the current path in one click (`Ctrl+Shift+C`). |
| **Tabs, Drag & Drop & OS Clipboard** | Reorderable tabs, full GTK3/GNOME clipboard sync (`Ctrl+C`/`Ctrl+X`/`Ctrl+V`), and cross-pane drag-and-drop. |
| **Light & Dark Modes** | Crisp, balanced light theme designed for long work sessions alongside a comfortable dark theme. |

---

<a id="installation"></a>
## 📦 Installation

Download the package for your Linux distribution from the [**Latest Release**](https://github.com/andremporto/cascade-files/releases/latest):

### 1. Debian / Ubuntu / Linux Mint / Pop!_OS (`.deb`)
```bash
sudo apt install ./Cascade_0.1.1_amd64.deb
```

### 2. Universal Flatpak (`.flatpak`)
```bash
flatpak install --user ./Cascade_0.1.1_x86_64.flatpak
flatpak run com.cascade.files
```

### 3. Portable AppImage (`.AppImage`)
```bash
chmod +x ./Cascade_0.1.1_amd64.AppImage
./Cascade_0.1.1_amd64.AppImage
```

> Verify integrity at any time with `sha256sum -c SHA256SUMS.txt` using the checksum file attached to each GitHub Release.

---

<a id="shortcuts"></a>
## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Ctrl+1` / `2` / `3` / `4` | Switch between Icons, List, Columns, and Gallery views |
| `Space` | Open / close Quick Look preview |
| `Ctrl+T` / `Ctrl+W` | New tab / Close current tab |
| `Ctrl+L` | Edit or copy current path bar |
| `Ctrl+Shift+C` | Copy selected item or folder path to clipboard |
| `Ctrl+F` | Focus search bar (current folder or full disk) |
| `Ctrl+H` | Toggle hidden files |
| `Ctrl+Shift+N` | Create new folder |
| `F2` / `Del` | Rename / Move to Trash |
| `Alt+←` / `Alt+→` | Navigate Back / Forward |

---

<details>
<summary>🛠️ <b>Build from Source (for developers)</b></summary>

<br />

**Prerequisites:** Node.js 22+, Rust (stable), `libwebkit2gtk-4.1-dev`, `libgtk-3-dev`, `ffmpeg`, and `poppler-utils`.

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
## 🔒 Privacy & Local-First Architecture

- **100% Local & Offline:** Zero telemetry, zero analytics, zero external network requests.
- All user preferences (tags, folder colors, pinned folders, window geometry) stay strictly in `~/.config/cascade-files/`.

---

<div align="center">
  <sub>© 2026 <strong>Cascade</strong> · MIT License</sub><br>
  <sub>Built by <a href="https://andreporto.vercel.app/" target="_blank">André Porto</a></sub>
</div>
